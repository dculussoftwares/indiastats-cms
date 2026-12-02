import Link from 'next/link'
import { getPartyColor } from '@/lib/partyColors'
import { PastWinningHistories } from '@/components/PastWinningHistories'
import type { FormerSeat } from '@/lib/formerBoundary'

export interface FormerSeatYear {
  year: number
  seat: FormerSeat
  /** Warning text for a seat whose published source lacks candidates, if any. */
  incompleteNote?: string
}

export interface FormerSeatViewProps {
  stateSlug: string
  stateCode: string
  stateName: string
  acNo: number
  /** The year chosen in the URL: highlighted and listed first. */
  selectedYear: number
  /** One entry per election that has data for this seat. */
  years: FormerSeatYear[]
  /** Optional link to the current seat that covers this area. Rendered only when given. */
  currentSeatLink?: { href: string; name: string; reservationChanged?: boolean }
}

const fmt = (n: number) => n.toLocaleString('en-IN')

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-border rounded bg-white p-3">
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="font-semibold tabular-nums">{value}</dd>
    </div>
  )
}

function YearSection({
  entry,
  props,
  selected,
}: {
  entry: FormerSeatYear
  props: FormerSeatViewProps
  selected: boolean
}) {
  const { seat, year, incompleteNote } = entry
  const { stateCode } = props
  const listedTotal = seat.candidates.reduce((sum, c) => sum + c.votes, 0)
  const base = seat.votesPolled ?? listedTotal
  const shareLabel = seat.votesPolled ? 'Share of votes polled' : 'Share of listed votes'
  const winner = seat.winner
  const runnerUp = seat.candidates.filter((c) => c !== winner && c.party !== 'NOTA')[0]
  const margin = winner && runnerUp ? winner.votes - runnerUp.votes : null
  const color = winner ? getPartyColor(winner.party, stateCode) : '#607d8b'

  return (
    <section
      id={`y${year}`}
      className={`border rounded p-4 space-y-4 ${selected ? 'border-red-600' : 'border-border'}`}
    >
      <h2 className="text-xl font-bold border-l-4 border-red-600 pl-3 flex items-center gap-2">
        {year} election
        {selected && (
          <span className="text-xs uppercase tracking-wide font-semibold text-red-700 bg-red-50 rounded px-2 py-0.5">
            Selected
          </span>
        )}
      </h2>

      {incompleteNote && (
        <p className="text-sm border border-amber-300 bg-amber-50 text-amber-900 rounded p-3">{incompleteNote}</p>
      )}

      <dl className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-sm">
        <div className="border border-border rounded bg-white p-3 col-span-2 lg:col-span-1" style={{ borderLeft: `4px solid ${color}` }}>
          <dt className="text-xs uppercase tracking-wide text-muted-foreground">Winner</dt>
          <dd className="font-semibold">{winner ? winner.name : 'not available'}</dd>
          {winner && (
            <dd className="text-xs text-muted-foreground">
              {winner.party} · {fmt(winner.votes)} votes
            </dd>
          )}
        </div>
        <StatBox label="Margin" value={margin !== null ? fmt(margin) : 'not available'} />
        <StatBox label="Electors" value={seat.electors ? fmt(seat.electors) : 'not available'} />
        <StatBox label="Votes polled" value={seat.votesPolled ? fmt(seat.votesPolled) : 'not available'} />
        <StatBox
          label="Turnout"
          value={seat.electors && seat.votesPolled ? `${((seat.votesPolled / seat.electors) * 100).toFixed(1)}%` : 'not available'}
        />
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
                <td className="p-2">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: getPartyColor(c.party, stateCode) }} />
                    {c.party}
                  </span>
                </td>
                <td className="p-2 text-right tabular-nums">{fmt(c.votes)}</td>
                <td className="p-2 text-right tabular-nums">{base > 0 ? `${((c.votes / base) * 100).toFixed(1)}%` : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function FormerSeatView(props: FormerSeatViewProps) {
  const { stateSlug, stateName, acNo, selectedYear, years, currentSeatLink } = props
  const ordered = [...years].sort((a, b) => (a.year === selectedYear ? -1 : b.year === selectedYear ? 1 : b.year - a.year))
  const primary = years.find((y) => y.year === selectedYear) ?? ordered[0]
  const name = primary.seat.name
  const otherNames = [...new Set(years.map((y) => y.seat.name).filter((n) => n && n !== name))]

  const history = years.map(({ year, seat }) => {
    const nonNota = seat.candidates.filter((c) => c.party !== 'NOTA')
    return {
      year,
      winner: seat.winner?.name ?? '',
      winnerParty: seat.winner?.party ?? '',
      winnerVotes: seat.winner?.votes ?? 0,
      totalVoters: seat.electors ?? 0,
      votesPolled: seat.votesPolled ?? 0,
      candidates: nonNota,
    }
  }).filter((h) => h.winner)

  return (
    <div className="container py-6 space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold border-l-4 border-red-600 pl-3">
          {name} <span className="text-muted-foreground text-lg font-normal">seat no. {acNo} (pre-2008 boundaries)</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-2 max-w-3xl">
          {stateName} assembly seat as drawn before the 2008 delimitation, with the {years.map((y) => y.year).sort().join(' and ')}{' '}
          results. Boundaries changed in 2008, so this is not the same area as any constituency of the same number or name today.
          {otherNames.length > 0 && ` The seat is also listed as ${otherNames.join(', ')} in the other election.`}
        </p>
        {currentSeatLink && (
          <p className="text-sm mt-2">
            <Link className="text-red-700 hover:underline" href={currentSeatLink.href}>
              Today&apos;s seat with the same name: {currentSeatLink.name}
            </Link>{' '}
            <span className="text-xs text-muted-foreground">
              (the boundaries changed, so it is not the same area{currentSeatLink.reservationChanged ? '; its reservation also changed' : ''})
            </span>
          </p>
        )}
      </div>

      <nav aria-label="Election year" className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-xs uppercase tracking-wide text-muted-foreground">Election</span>
        {[...years].sort((a, b) => b.year - a.year).map(({ year }) => (
          <Link
            key={year}
            href={`/${stateSlug}/former-constituencies/${year}/${acNo}`}
            aria-current={year === selectedYear ? 'page' : undefined}
            className={`rounded border px-3 py-1 font-medium ${
              year === selectedYear ? 'border-red-600 bg-red-600 text-white' : 'border-border hover:bg-muted'
            }`}
          >
            {year}
          </Link>
        ))}
        <Link className="ml-auto text-red-700 hover:underline" href={`/${stateSlug}/former-constituencies/${selectedYear}`}>
          All {selectedYear} seats
        </Link>
      </nav>

      {ordered.map((entry) => (
        <YearSection key={entry.year} entry={entry} props={props} selected={entry.year === selectedYear} />
      ))}

      {history.length > 1 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold border-l-4 border-red-600 pl-3">Winning history</h2>
          <PastWinningHistories electionHistory={history} />
        </section>
      )}

      <p className="text-xs text-muted-foreground">
        Source: Election Commission of India statistical reports. Only the candidates listed in those reports are shown.
      </p>
    </div>
  )
}
