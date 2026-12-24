/**
 * Data for the home page: the winner of every assembly seat at each state's latest election.
 */
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import { getAllStates } from '@/config/states'
import { getPartyColor, normalizePartyName } from '@/lib/partyColors'
import { getEnglishName } from '@/utilities/bilingualName'
import { getLatestElectionYear } from '@/utilities/seoMeta'

export interface HomeSeat {
  no: number
  name: string
  district: string
  href: string
  winner: string
  party: string
  margin: number
  /** Present only on reserved seats of states with a reserved-constituencies page */
  reserved?: 'SC' | 'ST'
}

export interface HomeParty {
  party: string
  color: string
  seats: number
}

export interface HomeState {
  code: string
  slug: string
  name: string
  year: number
  totalSeats: number
  districtCount: number
  historyStartYear: number
  majority: number
  /** Parties with seats, most first */
  parties: HomeParty[]
  /** The results-map page redirects away until a state has counting data */
  hasResultMap: boolean
  seats: HomeSeat[]
}

export interface HomeData {
  states: HomeState[]
  totalSeats: number
  totalDistricts: number
  totalBooths: number
}

/** Party colours that are too dark to read on the dark page are mixed towards white. */
function onDark(hex: string): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  const luminance = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255
  if (luminance >= 0.22) return hex
  return `#${rgb.map((c) => Math.round(c + (255 - c) * 0.38).toString(16).padStart(2, '0')).join('')}`
}

/** "TIRUVALLUR" or "R.MANI" → "Tiruvallur", "R.Mani". Mixed-case text is left alone. */
function titleCase(text: string): string {
  if (text !== text.toUpperCase()) return text
  return text.toLowerCase().replace(/(^|[\s.(-])([a-z])/g, (_, p, c) => p + c.toUpperCase())
}

async function _getHomeData(): Promise<HomeData> {
  const payload = await getPayload({ config })

  const [districts, booths] = await Promise.all([
    payload.find({
      collection: 'districts',
      pagination: false,
      depth: 0,
      select: { districtId: true, slug: true },
    }),
    payload.count({ collection: 'booths' }),
  ])
  const districtSlugs = new Map(districts.docs.map((d) => [d.districtId, d.slug]))

  const states = await Promise.all(
    getAllStates().map(async (state): Promise<HomeState> => {
      const year = getLatestElectionYear(state)!
      const [assemblies, results, counted] = await Promise.all([
        payload.find({
          collection: 'assemblies',
          where: { stateCode: { equals: state.code } },
          pagination: false,
          depth: 0,
          select: { assemblyId: true, name: true, slug: true, districtId: true, districtName: true, voters: true },
        }),
        payload.find({
          collection: 'election-history',
          where: { and: [{ stateCode: { equals: state.code } }, { electionYear: { equals: year } }] },
          pagination: false,
          depth: 0,
          select: { assemblyId: true, candidateName: true, candidateParty: true, candidateVotes: true },
        }),
        payload.count({
          collection: 'live-election-results',
          where: { stateCode: { equals: state.code }, status: { not_equals: 'pending' } },
        }),
      ])

      // The two highest candidates of each seat
      const top = new Map<string, (typeof results.docs)[number][]>()
      for (const row of results.docs) {
        if (row.candidateParty === 'NOTA' || row.candidateName === 'NOTA') continue
        const list = top.get(row.assemblyId) ?? []
        list.push(row)
        list.sort((a, b) => b.candidateVotes - a.candidateVotes)
        top.set(row.assemblyId, list.slice(0, 2))
      }

      const seats: HomeSeat[] = []
      for (const assembly of assemblies.docs) {
        const [first, second] = top.get(assembly.assemblyId) ?? []
        if (!first) continue
        const districtSlug = districtSlugs.get(assembly.districtId ?? '') ?? assembly.districtId
        const raw = (first.candidateParty ?? 'IND').trim()
        const party = raw === 'CPIM' ? 'CPI(M)' : normalizePartyName(raw, state.code)
        const no = Number(assembly.assemblyId.match(/(\d+)$/)?.[1])
        const isReserved =
          state.reservedSeatsPage &&
          (assembly.voters as { isReservedAc?: boolean } | null)?.isReservedAc
        seats.push({
          ...(isReserved && {
            reserved: state.reservedSeatsPage!.stSeats.includes(no) ? 'ST' : 'SC',
          }),
          no,
          name: titleCase(getEnglishName(assembly.name)),
          district: titleCase(getEnglishName(assembly.districtName)),
          href: `/${state.slug}/assembly/${districtSlug}/${assembly.slug}`,
          winner: titleCase(getEnglishName(first.candidateName)),
          party,
          margin: first.candidateVotes - (second?.candidateVotes ?? 0),
        })
      }
      seats.sort((a, b) => a.no - b.no)

      const tally = new Map<string, number>()
      for (const seat of seats) tally.set(seat.party, (tally.get(seat.party) ?? 0) + 1)

      return {
        code: state.code,
        slug: state.slug,
        name: state.name,
        year,
        totalSeats: state.assemblyCount,
        districtCount: state.districtCount,
        historyStartYear: state.historyStartYear,
        majority: Math.floor(state.assemblyCount / 2) + 1,
        parties: [...tally]
          .map(([party, count]) => ({
            party,
            color: onDark(getPartyColor(party, state.code)),
            seats: count,
          }))
          .sort((a, b) => b.seats - a.seats),
        hasResultMap: counted.totalDocs > 0,
        seats,
      }
    }),
  )

  return {
    states,
    totalSeats: states.reduce((n, s) => n + s.totalSeats, 0),
    totalDistricts: states.reduce((n, s) => n + s.districtCount, 0),
    totalBooths: booths.totalDocs,
  }
}

export const getHomeData = unstable_cache(_getHomeData, ['home-data-v4'], {
  tags: ['home', 'assemblies'],
  revalidate: 3600, // 1 hour, so the results-map link appears soon after counting starts
})
