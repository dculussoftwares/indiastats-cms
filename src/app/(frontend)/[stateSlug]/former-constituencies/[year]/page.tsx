import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getStateBySlug } from '@/config/states'
import { getPartyColor } from '@/lib/partyColors'
import { getFormerSeats } from '@/lib/formerBoundary'
import { Breadcrumbs } from '@/components/Breadcrumbs'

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
        numbers do not match today&apos;s constituencies, so these results do not appear on the current assembly pages.
      </p>

      <div className="flex flex-wrap gap-2 my-4">
        {tally.map(([party, n]) => (
          <span key={party} className="inline-flex items-center gap-2 border border-border rounded px-2 py-1 text-xs">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: getPartyColor(party, state.code) }} />
            {party} <strong>{n}</strong>
          </span>
        ))}
      </div>

      <div className="overflow-x-auto border border-border rounded">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-left">
            <tr>
              <th className="p-2 w-14">No.</th>
              <th className="p-2">Constituency</th>
              <th className="p-2">Winner</th>
              <th className="p-2">Party</th>
              <th className="p-2 text-right">Votes</th>
            </tr>
          </thead>
          <tbody>
            {seats.map((s) => (
              <tr key={s.acNo} className="border-t border-border">
                <td className="p-2 text-muted-foreground">{s.acNo}</td>
                <td className="p-2">
                  <Link className="text-red-700 hover:underline" href={`/${stateSlug}/former-constituencies/${y}/${s.acNo}`}>
                    {s.name}
                  </Link>
                </td>
                <td className="p-2">{s.winner?.name ?? '–'}</td>
                <td className="p-2">{s.winner?.party ?? '–'}</td>
                <td className="p-2 text-right tabular-nums">{s.winner ? s.winner.votes.toLocaleString('en-IN') : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
