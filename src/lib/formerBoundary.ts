import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import { turnoutUsable } from '@/lib/turnout'

export interface FormerCandidate {
  name: string
  party: string
  votes: number
}

export interface FormerSeat {
  acNo: number
  name: string
  electors: number | null
  votesPolled: number | null
  candidates: FormerCandidate[] // highest votes first, NOTA last
  winner: FormerCandidate | null
}

const NOTA = 'NOTA'

/** Seats whose published source is known to lack candidates, keyed `<STATE>-<year>-<seat>`. */
export const INCOMPLETE_SEATS: Record<string, string> = {
  'UP-2002-403': 'Nine candidates of this seat are missing from the published report, so the list below is incomplete.',
  'PB-2007-12': 'The published report has no detailed page for this seat, so only the winner and runner-up are listed.',
}

/** Stored id of a seat on pre-current boundaries, e.g. up-2002-ac391. */
export const formerSeatId = (stateCode: string, year: number, acNo: number) =>
  `${stateCode.toLowerCase()}-${year}-ac${String(acNo).padStart(3, '0')}`

function toSeat(acNo: number, rows: any[]): FormerSeat {
  const candidates = rows
    .map((r) => ({ name: r.candidateName as string, party: (r.candidateParty || 'IND') as string, votes: r.candidateVotes as number }))
    .sort((a, b) => (a.party === NOTA ? 1 : b.party === NOTA ? -1 : b.votes - a.votes))
  const first = rows[0]
  const electors = first?.totalVoters ?? null
  const polled = first?.votesPolled ?? null
  return {
    acNo,
    name: first?.assemblyName ?? '',
    electors,
    votesPolled: turnoutUsable(electors, polled) ? polled : null,
    candidates,
    winner: candidates.find((c) => c.party !== NOTA) ?? null,
  }
}

/** One page of `limit` rows at a time keeps each query small; 403 seats is ~6k rows. */
async function allRows(stateCode: string, year: number, where: Where) {
  const payload = await getPayload({ config })
  const rows: any[] = []
  for (let page = 1; ; page++) {
    const res = await payload.find({
      collection: 'election-history',
      where: { and: [{ stateCode: { equals: stateCode } }, { electionYear: { equals: year } }, where] },
      limit: 1000,
      page,
      depth: 0,
      pagination: true,
      sort: 'id', // a unique order, so paging never repeats or skips a row
    })
    rows.push(...(res.docs as any[]))
    if (!res.hasNextPage) return rows
  }
}

export async function getFormerSeat(stateCode: string, year: number, acNo: number): Promise<FormerSeat | null> {
  const rows = await allRows(stateCode, year, { assemblyId: { equals: formerSeatId(stateCode, year, acNo) } })
  return rows.length ? toSeat(acNo, rows) : null
}

export async function getFormerSeats(stateCode: string, year: number): Promise<FormerSeat[]> {
  const rows = await allRows(stateCode, year, { assemblyId: { like: `${stateCode.toLowerCase()}-${year}-ac` } })
  const byNo = new Map<number, any[]>()
  for (const r of rows) byNo.set(r.assemblyNo, [...(byNo.get(r.assemblyNo) ?? []), r])
  return [...byNo.entries()].sort((a, b) => a[0] - b[0]).map(([no, rs]) => toSeat(no, rs))
}
