import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getStateBySlug } from '@/config/states'
import { getPartyColor } from '@/lib/partyColors'
import { getFormerSeats } from '@/lib/formerBoundary'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { FormerSeatsTable } from '@/components/FormerSeat/FormerSeatsTable'

export const revalidate = 86400
export const dynamicParams = true

interface Props {
  params: Promise<{ stateSlug: string; year: string }>
}

function resolve(stateSlug: string, year: string) {
  const state = getStateBySlug(stateSlug)
  const y = Number(year)
  return state && state.formerBoundaryYears?.includes(y) ? { state, y } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stateSlug, year } = await params
  const found = resolve(stateSlug, year)
  if (!found) return { title: 'Not Found | IndiaStats.org', robots: { index: false, follow: false } }
  return {
    title: `${found.state.name} ${year} Assembly Election Results by Constituency (pre-2008 boundaries)`,
    description: `Winners of all ${found.state.assemblyCount} ${found.state.name} assembly constituencies in ${year}, on the seat boundaries used before the 2008 delimitation.`,
  }
}

export default async function FormerConstituenciesPage({ params }: Props) {
  const { stateSlug, year } = await params
  const found = resolve(stateSlug, year)
  if (!found) notFound()
  const { state, y } = found
  const seats = await getFormerSeats(state.code, y)
  if (seats.length === 0) notFound()

  const wins = new Map<string, number>()
  for (const s of seats) if (s.winner) wins.set(s.winner.party, (wins.get(s.winner.party) ?? 0) + 1)
  const tally = [...wins.entries()].sort((a, b) => b[1] - a[1])

  return (
    <div className="container py-6">
      <Breadcrumbs
        items={[
          { name: state.name, url: `/${stateSlug}/dashboard` },
          { name: `${y} constituencies`, url: `/${stateSlug}/former-constituencies/${y}` },
        ]}
      />
      <h1 className="text-2xl font-bold border-l-4 border-red-600 pl-3 mt-3">
        {state.name} {y}: results by constituency
      </h1>
      <p className="text-sm text-muted-foreground mt-2 max-w-3xl">
        These are the {seats.length} seats as they were in {y}, before the 2008 delimitation redrew the map. Names and
        numbers do not match today&apos;s constituencies. Where a current seat has the same name as an old one, its page
        links here, but the two are not the same area.{' '}
        <Link className="text-red-700 hover:underline" href={`/${stateSlug}/election-analysis/${y}`}>
          See the {y} election analysis
        </Link>
        .
      </p>

      <nav aria-label="Election year" className="flex items-center gap-2 mt-4 text-sm">
        <span className="text-xs uppercase tracking-wide text-muted-foreground">Election</span>
        {[...(state.formerBoundaryYears ?? [])].sort((a, b) => b - a).map((yr) => (
          <Link
            key={yr}
            href={`/${stateSlug}/former-constituencies/${yr}`}
            aria-current={yr === y ? 'page' : undefined}
            className={`rounded border px-3 py-1 font-medium ${yr === y ? 'border-red-600 bg-red-600 text-white' : 'border-border hover:bg-muted'}`}
          >
            {yr}
          </Link>
        ))}
      </nav>

      <div className="flex flex-wrap gap-2 my-4">
        {tally.map(([party, n]) => (
          <span key={party} className="inline-flex items-center gap-2 border border-border rounded px-2 py-1 text-xs">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: getPartyColor(party, state.code) }} />
            {party} <strong>{n}</strong>
          </span>
        ))}
      </div>

      <FormerSeatsTable
        stateSlug={stateSlug}
        year={y}
        rows={seats.map((s) => ({
          acNo: s.acNo,
          name: s.name,
          winnerName: s.winner?.name ?? null,
          party: s.winner?.party ?? null,
          votes: s.winner?.votes ?? null,
          color: s.winner ? getPartyColor(s.winner.party, state.code) : '#607d8b',
        }))}
      />
    </div>
  )
}
