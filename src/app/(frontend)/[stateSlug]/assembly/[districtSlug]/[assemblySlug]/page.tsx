import { getPayload } from 'payload'
import { latestElectionYear } from '@/lib/turnout'
import config from '@payload-config'
import { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { unstable_cache } from 'next/cache'
import { AssemblyPageClient } from './AssemblyPageClient'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { getStateBySlug, getStateByCode, stateCodeToSlug } from '@/config/states'
import { getServerSideURL } from '@/utilities/getURL'
import { clampDescription } from '@/utilities/seoMeta'
import { getFormerSeat, INCOMPLETE_SEATS } from '@/lib/formerBoundary'
import { formerSeatFor, isNewSinceDelimitation } from '@/lib/formerSeatMap'
import { AssemblyPageJsonLd, DatasetJsonLd } from '@/components/seo/JsonLd'
import { RelatedPostsForPlace } from '@/components/RelatedPostsForPlace'
import { Suspense } from 'react'

// Revalidate every 24 hours (ISR)
export const revalidate = 86400

// Pre-generate all assembly pages at build time
export async function generateStaticParams() {
  const payload = await getPayload({ config })

  const assemblies = await payload.find({
    collection: 'assemblies',
    limit: 1000,
    select: { slug: true, districtId: true, stateCode: true },
  })

  // Get district slugs mapping
  const districts = await payload.find({
    collection: 'districts',
    limit: 200,
    select: { districtId: true, slug: true },
  })

  const districtIdToSlug = new Map<string, string>()
  districts.docs.forEach((d: any) => {
    if (d.districtId && d.slug) {
      districtIdToSlug.set(d.districtId, d.slug)
    }
  })

  // Generate params for all assemblies
  return assemblies.docs
    .filter((assembly: any) => assembly.slug && assembly.districtId && assembly.stateCode)
    .map((assembly: any) => ({
      stateSlug: stateCodeToSlug(assembly.stateCode),
      districtSlug: districtIdToSlug.get(assembly.districtId) || assembly.districtId,
      assemblySlug: assembly.slug,
    }))
}

interface PageProps {
  params: Promise<{ districtSlug: string; assemblySlug: string; stateSlug: string }>
}

const cleanBilingual = (value: string | null | undefined): string =>
  value ? (value.split(' / ')[1] || value).trim() : ''

/**
 * Data-driven meta description, built from whole clauses so it never ends mid-sentence:
 * "<Seat> (<District>, <State>): <year> winner <Name> (<Party>), <N> voters, <B> booths and
 * results since <first year>." Optional clauses are dropped (last first) until it fits.
 */
function buildAssemblyDescription(args: {
  seat: string
  district: string
  state: string
  latest?: { year: number; winner: string; winnerParty: string; provisional?: boolean } | null
  voters?: number | null
  booths?: number | null
  firstYear?: number | null
}): string {
  const MAX = 155
  const head = `${args.seat} (${[args.district, args.state].filter(Boolean).join(', ')})`
  const winnerName = cleanBilingual(args.latest?.winner)
  const lead =
    args.latest && winnerName && winnerName !== 'Unknown'
      ? `${args.latest.year} ${args.latest.provisional ? 'leading' : 'winner'} ${winnerName}${args.latest.winnerParty ? ` (${args.latest.winnerParty})` : ''}`
      : null
  const optional: string[] = []
  if (args.voters && args.voters > 0) optional.push(`${args.voters.toLocaleString('en-IN')} voters`)
  if (args.booths && args.booths > 0) optional.push(`${args.booths.toLocaleString('en-IN')} booths`)
  if (args.firstYear) optional.push(`results since ${args.firstYear}`)

  const compose = (clauses: string[]): string => {
    if (clauses.length === 0) return `${head}.`
    const list =
      clauses.length === 1
        ? clauses[0]
        : `${clauses.slice(0, -1).join(', ')} and ${clauses[clauses.length - 1]}`
    return `${head}: ${list}.`
  }

  const clauses = lead ? [lead, ...optional] : optional
  while (clauses.length > 0) {
    const text = compose(clauses)
    if (text.length <= MAX) return text
    clauses.pop()
  }
  return clampDescription(compose([]), MAX)
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { assemblySlug, districtSlug, stateSlug } = await params
  const stateConfig = getStateBySlug(stateSlug)
  const stateCode = stateConfig?.code ?? 'TN'
  const stateName = stateConfig?.name ?? stateSlug

  const data = stateConfig ? await getAssemblyData(stateCode, districtSlug, assemblySlug) : null

  if (!data) {
    return {
      title: 'Assembly Not Found',
      robots: {
        index: false,
        follow: false,
        nocache: true,
      },
    }
  }

  const cleanName = cleanBilingual(data.name)
  const cleanDistrictName = cleanBilingual(data.districtName)
  const latest = data.electionHistory[0] ?? null
  const firstYear = data.electionHistory[data.electionHistory.length - 1]?.year ?? null
  const titleYear = latest?.year ?? latestElectionYear(stateCode)

  const description = buildAssemblyDescription({
    seat: cleanName,
    district: cleanDistrictName,
    state: stateName,
    latest,
    voters: data.voters?.total ?? null,
    booths: data.noOfBooths ?? null,
    firstYear: firstYear && firstYear !== latest?.year ? firstYear : null,
  })

  // Generate OG image URL
  const baseUrl = getServerSideURL()
  const ogImageUrl = `${baseUrl}/api/og/${data.assemblyId}`
  const canonicalUrl = `${baseUrl}/${stateSlug}/assembly/${districtSlug}/${assemblySlug}`

  return {
    title: `${cleanName} Assembly Election Result${titleYear ? ` ${titleYear}` : ''}: Winner, MLA List & Vote Share`,
    description,
    keywords: [
      `${cleanName} assembly`,
      `${cleanName} MLA`,
      `${stateName} elections`,
      `${cleanDistrictName} district`,
      'voter data',
      'election history',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${cleanName} Assembly - Election Data & Statistics`,
      description,
      type: 'website',
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${cleanName} Assembly Quick View`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cleanName} Assembly - Election Data`,
      description,
      images: [ogImageUrl],
    },
  }
}

async function _getAssemblyData(stateCode: string, districtSlug: string, assemblySlug: string) {
  const payload = await getPayload({ config })

  // Get assembly info by slug and stateCode
  const assemblyResult = await payload.find({
    collection: 'assemblies',
    where: {
      and: [
        {
          or: [
            { slug: { equals: assemblySlug } },
            { assemblyId: { equals: assemblySlug } },
          ]
        },
        { stateCode: { equals: stateCode } }
      ]
    },
    limit: 1,
  })

  if (!assemblyResult.docs[0]) {
    return null
  }

  const assembly = assemblyResult.docs[0] as any
  const assemblyId = assembly.assemblyId

  // Get election history for this assembly
  const historyResult = await payload.find({
    collection: 'election-history',
    where: { assemblyId: { equals: assemblyId } },
    sort: '-electionYear',
    limit: 500,
  })

  // Process election history - group by year and find winners
  const historyByYear = new Map<number, any[]>()
  historyResult.docs.forEach((record: any) => {
    const year = record.electionYear
    if (!historyByYear.has(year)) {
      historyByYear.set(year, [])
    }
    historyByYear.get(year)!.push({
      name: record.candidateName,
      party: record.candidateParty || 'IND',
      votes: record.candidateVotes,
      totalVoters: record.totalVoters,
      votesPolled: record.votesPolled,
    })
  })

  // Sort candidates by votes and get election results
  let electionHistory = Array.from(historyByYear.entries())
    .map(([year, candidates]) => {
      candidates.sort((a, b) => b.votes - a.votes)
      const winner = candidates[0]
      return {
        year,
        winner: winner?.name || 'Unknown',
        winnerParty: winner?.party || 'IND',
        winnerVotes: winner?.votes || 0,
        totalVoters: winner?.totalVoters || 0,
        votesPolled: winner?.votesPolled || 0,
        candidates: candidates.slice(0, 5), // Top 5 candidates
      }
    })
    .sort((a, b) => b.year - a.year)

  // Merge live election results (overrides historical data for the same year)
  const liveResult = await payload.find({
    collection: 'live-election-results',
    where: {
      and: [{ assemblyId: { equals: assemblyId } }, { status: { not_equals: 'pending' } }],
    },
    limit: 10,
  })
  if (liveResult.docs.length > 0) {
    const liveYears = new Set(liveResult.docs.map((doc: any) => doc.year as number))
    const liveHistory = liveResult.docs.map((doc: any) => {
      const parties = ((doc.parties as any[]) || [])
        .slice()
        .sort((a: any, b: any) => b.votes - a.votes)
      const winner = parties[0]
      return {
        year: doc.year as number,
        // Counting-day rows (counting/leading) are provisional until declared
        provisional: doc.status !== 'declared',
        winner: winner?.candidateName || 'Unknown',
        winnerParty: winner?.name || 'IND',
        winnerVotes: winner?.votes || 0,
        totalVoters: doc.electors || 0,
        votesPolled: doc.votes || 0,
        candidates: parties.map((p: any) => ({
          name: p.candidateName || '',
          party: p.name || 'IND',
          votes: p.votes || 0,
        })),
      }
    })
    electionHistory = [
      ...liveHistory,
      ...electionHistory.filter((e) => !liveYears.has(e.year)),
    ].sort((a, b) => b.year - a.year)
  }

  // Get booth count
  const boothsCount = await payload.count({
    collection: 'booths',
    where: { assemblyId: { equals: assemblyId } },
  })

  // Get caste census data for this assembly
  const casteCensusResult = await payload.find({
    collection: 'caste-census',
    where: { assemblyId: { equals: assemblyId } },
    limit: 1,
  })

  const casteData = casteCensusResult.docs[0]
    ? {
        assemblyId: (casteCensusResult.docs[0] as any).assemblyId,
        assemblyName: (casteCensusResult.docs[0] as any).assemblyName,
        rank1Caste: (casteCensusResult.docs[0] as any).rank1Caste,
        rank1Percentage: (casteCensusResult.docs[0] as any).rank1Percentage,
        rank2Caste: (casteCensusResult.docs[0] as any).rank2Caste,
        rank2Percentage: (casteCensusResult.docs[0] as any).rank2Percentage,
        rank3Caste: (casteCensusResult.docs[0] as any).rank3Caste,
        rank3Percentage: (casteCensusResult.docs[0] as any).rank3Percentage,
        rank4Caste: (casteCensusResult.docs[0] as any).rank4Caste,
        rank4Percentage: (casteCensusResult.docs[0] as any).rank4Percentage,
        rank5Caste: (casteCensusResult.docs[0] as any).rank5Caste,
        rank5Percentage: (casteCensusResult.docs[0] as any).rank5Percentage,
      }
    : null

  // Get all alliances data (grouped by year)
  const alliancesResult = await payload.find({
    collection: 'alliances',
    limit: 500,
  })

  const allianceData: Record<
    number,
    { allianceName: string; parties: { partyName: string }[]; color: string }[]
  > = {}
  alliancesResult.docs.forEach((alliance: any) => {
    const year = alliance.electionYear
    if (!allianceData[year]) {
      allianceData[year] = []
    }
    allianceData[year].push({
      allianceName: alliance.allianceName,
      parties: alliance.parties,
      color: alliance.color,
    })
  })

  // Resolve real district slug if districtSlug in URL was an ID
  let resolvedDistrictSlug = districtSlug
  if (assembly.districtId) {
    const districtRes = await payload.find({
      collection: 'districts',
      where: {
        or: [
          { slug: { equals: districtSlug } },
          { districtId: { equals: assembly.districtId } },
        ],
      },
      limit: 1,
    })
    if (districtRes.docs[0]?.slug) {
      resolvedDistrictSlug = districtRes.docs[0].slug
    }
  }

  // Earlier seat of the same name (pre-2008 boundaries). Kept apart from electionHistory on purpose.
  const RES: Record<string, string> = { GEN: 'General', SC: 'SC', ST: 'ST' }
  const stateFormerYears = getStateByCode(stateCode)?.formerBoundaryYears ?? []
  const link = stateFormerYears.length ? formerSeatFor(stateCode, assemblyId) : null
  let earlierSeat: {
    formerSeatNo: number
    formerName: string
    reservationNote: string | null
    years: {
      year: number
      winner: string
      party: string
      votes: number
      totalVoters: number | null
      votesPolled: number | null
      candidates: { name: string; party: string; votes: number }[]
    }[]
  } | null = null
  if (link) {
    const seats = await Promise.all(
      stateFormerYears.map(async (year) => ({ year, seat: await getFormerSeat(stateCode, year, link.formerSeatNo) })),
    )
    const years = seats.flatMap(({ year, seat }) =>
      seat?.winner
        ? [
            {
              year,
              winner: seat.winner.name,
              party: seat.winner.party,
              votes: seat.winner.votes,
              totalVoters: seat.electors,
              votesPolled: seat.votesPolled,
              candidates: seat.candidates.slice(0, 5),
            },
          ]
        : [],
    )
    const fr = link.formerReservation ? (RES[link.formerReservation] ?? link.formerReservation) : ''
    const cr = link.currentReservation ? (RES[link.currentReservation] ?? link.currentReservation) : ''
    earlierSeat = {
      formerSeatNo: link.formerSeatNo,
      formerName: link.formerName,
      reservationNote:
        link.reservationChanged && fr && cr ? `It was a ${fr} seat then; it is ${cr} now.` : null,
      years,
    }
  }
  const isNewSeat = stateFormerYears.length > 0 && isNewSinceDelimitation(stateCode, assemblyId)

  return {
    earlierSeat,
    isNewSeat,
    assemblyId: assembly.assemblyId,
    assemblySlug: assembly.slug,
    districtSlug: resolvedDistrictSlug,
    districtId: assembly.districtId,
    name: assembly.name,
    districtName: assembly.districtName,
    noOfBooths: assembly.noOfBooths || boothsCount.totalDocs,
    hasBoothList: boothsCount.totalDocs > 0,
    voters: assembly.voters
      ? {
          male: Number(assembly.voters.male) || 0,
          female: Number(assembly.voters.female) || 0,
          trans: Number(assembly.voters.trans) || 0,
          total: Number(assembly.voters.total) || 0,
          isReservedAc: assembly.voters.isReservedAc || false,
        }
      : null,
    lastElectionVoters: assembly.lastElectionVoters
      ? {
          male: Number(assembly.lastElectionVoters.male) || 0,
          female: Number(assembly.lastElectionVoters.female) || 0,
          trans: Number(assembly.lastElectionVoters.trans) || 0,
          total: Number(assembly.lastElectionVoters.total) || 0,
        }
      : null,
    electedMla: assembly.electedMla,
    electionHistory,
    casteData,
    allianceData,
    description: (assembly.description as string) || null,
    metaDescription: (assembly.metaDescription as string) || null,
    knownBusinesses: (assembly.knownBusinesses as any) || null,
  }
}

const getAssemblyData = (stateCode: string, districtSlug: string, assemblySlug: string) =>
  unstable_cache(
    () => _getAssemblyData(stateCode, districtSlug, assemblySlug),
    ['assembly-data-v7', stateCode, districtSlug, assemblySlug],
    {
      tags: [`assembly_${stateCode}_${assemblySlug}`],
      revalidate: 86400, // 24 hours
    },
  )()

export default async function AssemblyPage({ params }: PageProps) {
  const { districtSlug, assemblySlug, stateSlug } = await params
  const stateConfig = getStateBySlug(stateSlug)
  if (!stateConfig) {
    notFound()
  }
  const data = await getAssemblyData(stateConfig.code, districtSlug, assemblySlug)

  if (!data) {
    notFound()
  }

  // If accessed via old ID or outdated districtSlug, 301 redirect to canonical slug URL
  if (data.assemblySlug !== assemblySlug || data.districtSlug !== districtSlug) {
    redirect(`/${stateSlug}/assembly/${data.districtSlug}/${data.assemblySlug}`)
  }

  const stateName = stateConfig.name
  const cleanName = data.name.split(' / ')[1] || data.name
  const cleanDistrictName = data.districtName.split(' / ')[1] || data.districtName
  const baseUrl = getServerSideURL()
  const pageUrl = `${baseUrl}/${stateSlug}/assembly/${districtSlug}/${assemblySlug}`
  const latestElection = data.electionHistory[0]
  const oldestElectionYear = data.electionHistory[data.electionHistory.length - 1]?.year ?? latestElection?.year
  const temporalCoverage = oldestElectionYear
    ? `${oldestElectionYear}/${latestElection?.year ?? oldestElectionYear}`
    : '1977/2026'

  return (
    <div className="container py-6">
      {/* Server-rendered JSON-LD — visible to AI crawlers that don't execute JS */}
      <AssemblyPageJsonLd
        assemblyName={cleanName}
        districtName={cleanDistrictName}
        description={
          data.metaDescription ||
          `Election data for ${cleanName} assembly constituency, ${stateName}.`
        }
        url={pageUrl}
        stateName={stateName}
      />
      <DatasetJsonLd
        name={`${cleanName} Assembly Constituency — Election & Voter Data`}
        description={`Complete election history for ${cleanName} constituency from ${oldestElectionYear ?? 1977}–${latestElection?.year ?? 2026}, including candidate-level results, voter turnout, and demographic data.`}
        url={pageUrl}
        temporalCoverage={temporalCoverage}
        assemblyName={cleanName}
        districtName={cleanDistrictName}
        stateName={stateName}
      />

      <Breadcrumbs
        items={[
          {
            name: stateSlug
              .split('-')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' '),
            url: `/${stateSlug}/dashboard`,
          },
          {
            name: cleanDistrictName,
            url: `/${stateSlug}/district/${districtSlug}`,
          },
          {
            name: cleanName,
            url: `/${stateSlug}/assembly/${districtSlug}/${assemblySlug}`,
          },
        ]}
      />

      {/* Factual summary — server-rendered, citable by AI crawlers */}
      {latestElection && (
        <p className="text-xs text-muted-foreground mt-1 mb-1">
          {cleanName} · {cleanDistrictName} District, {stateName}
          {' · '}{latestElection.year} winner: {latestElection.winner} ({latestElection.winnerParty}
          {data.voters?.total
            ? `) · ${data.voters.total.toLocaleString()} registered voters`
            : ')'}
        </p>
      )}

      <AssemblyPageClient data={data} stateSlug={stateSlug} />
      <Suspense fallback={null}>
        <RelatedPostsForPlace
          stateCode={stateConfig.code}
          stateName={stateName}
          placeNames={[cleanName, cleanDistrictName]}
        />
      </Suspense>
    </div>
  )
}
