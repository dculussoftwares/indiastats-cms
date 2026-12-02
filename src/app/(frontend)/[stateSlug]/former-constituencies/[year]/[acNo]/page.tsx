import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getStateBySlug } from '@/config/states'
import { getFormerSeat, INCOMPLETE_SEATS } from '@/lib/formerBoundary'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const revalidate = 86400
export const dynamicParams = true

interface Props {
  params: Promise<{ stateSlug: string; year: string; acNo: string }>
}

function resolve(stateSlug: string, year: string, acNo: string) {
  const state = getStateBySlug(stateSlug)
  const y = Number(year)
  const no = Number(acNo)
  if (!state || !state.formerBoundaryYears?.includes(y) || !Number.isInteger(no) || no < 1) return null
  return { state, y, no }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stateSlug, year, acNo } = await params
  const found = resolve(stateSlug, year, acNo)
  const seat = found && (await getFormerSeat(found.state.code, found.y, found.no))
  if (!found || !seat) return { title: 'Not Found | IndiaStats.org', robots: { index: false, follow: false } }
  return {
    title: `${seat.name} ${year} Assembly Election Result (pre-2008 boundaries) | ${found.state.name}`,
    description: `${seat.name} constituency, ${found.state.name}, ${year}: the listed candidates and their votes, on the seat boundaries used before 2008.`,
  }
}

export default async function FormerSeatPage({ params }: Props) {
  const { stateSlug, year, acNo } = await params
  const found = resolve(stateSlug, year, acNo)
  if (!found) notFound()
  const { state, y, no } = found
  const seat = await getFormerSeat(state.code, y, no)
  if (!seat) notFound()

  // share of the votes counted for the listed candidates, always available; turnout only if known
  const base = seat.votesPolled ?? seat.candidates.reduce((sum, c) => sum + c.votes, 0)
  const shareLabel = seat.votesPolled ? 'Share of votes polled' : 'Share of listed votes'

  return (
    <div className="container py-6">
      <Breadcrumbs
        items={[
          { name: state.name, url: `/${stateSlug}/dashboard` },
          { name: `${y} constituencies`, url: `/${stateSlug}/former-constituencies/${y}` },
          { name: seat.name, url: `/${stateSlug}/former-constituencies/${y}/${no}` },
        ]}
      />
      <h1 className="text-2xl font-bold border-l-4 border-red-600 pl-3 mt-3">
        {seat.name} ({y}) <span className="text-muted-foreground text-lg">seat no. {no}</span>
      </h1>
      <p className="text-sm text-muted-foreground mt-2 max-w-3xl">
        This is the {seat.name} seat as drawn before the 2008 delimitation. It is not the same area as any constituency of
        the same number today.{' '}
        <Link className="text-red-700 hover:underline" href={`/${stateSlug}/former-constituencies/${y}`}>
          See all {y} seats
        </Link>
        .
      </p>

      {INCOMPLETE_SEATS[`${state.code}-${y}-${no}`] && (
        <p className="text-sm border border-amber-300 bg-amber-50 text-amber-900 rounded p-3 my-4">
          {INCOMPLETE_SEATS[`${state.code}-${y}-${no}`]}
        </p>
      )}

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4 text-sm">
        <div className="border border-border rounded p-3">
          <dt className="text-xs uppercase tracking-wide text-muted-foreground">Winner</dt>
          <dd className="font-semibold">{seat.winner ? `${seat.winner.name} (${seat.winner.party})` : '–'}</dd>
        </div>
        <div className="border border-border rounded p-3">
          <dt className="text-xs uppercase tracking-wide text-muted-foreground">Electors</dt>
          <dd className="font-semibold tabular-nums">{seat.electors ? seat.electors.toLocaleString('en-IN') : 'not available'}</dd>
        </div>
        <div className="border border-border rounded p-3">
          <dt className="text-xs uppercase tracking-wide text-muted-foreground">Votes polled</dt>
          <dd className="font-semibold tabular-nums">{seat.votesPolled ? seat.votesPolled.toLocaleString('en-IN') : 'not available'}</dd>
        </div>
        <div className="border border-border rounded p-3">
          <dt className="text-xs uppercase tracking-wide text-muted-foreground">Turnout</dt>
          <dd className="font-semibold tabular-nums">
            {seat.electors && seat.votesPolled ? `${((seat.votesPolled / seat.electors) * 100).toFixed(1)}%` : 'not available'}
          </dd>
        </div>
      </dl>

      <div className="overflow-x-auto border border-border rounded">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-left">
            <tr>
              <th className="p-2 w-10">#</th>
              <th className="p-2">Candidate</th>
              <th className="p-2">Party</th>
              <th className="p-2 text-right">Votes</th>
              <th className="p-2 text-right">{shareLabel}</th>
            </tr>
          </thead>
          <tbody>
            {seat.candidates.map((c, i) => (
              <tr key={`${c.name}-${i}`} className="border-t border-border">
                <td className="p-2 text-muted-foreground">{i + 1}</td>
                <td className="p-2">{c.name}</td>
                <td className="p-2">{c.party}</td>
                <td className="p-2 text-right tabular-nums">{c.votes.toLocaleString('en-IN')}</td>
                <td className="p-2 text-right tabular-nums">{base > 0 ? `${((c.votes / base) * 100).toFixed(1)}%` : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground mt-3">Source: Election Commission of India statistical report.</p>
    </div>
  )
}
