import Link from 'next/link'
import { getPartyColor } from '@/lib/partyColors'

export interface EarlierSeatYear {
  year: number
  winner: string
  party: string
  votes: number
  incomplete?: boolean
  totalVoters?: number | null
  votesPolled?: number | null
  candidates?: { name: string; party: string; votes: number }[]
}

export interface EarlierSeatData {
  formerSeatNo: number
  formerName: string
  reservationNote: string | null
  years: EarlierSeatYear[]
}

interface Props {
  stateSlug: string
  boundaryYears: number[]
  earlierSeat: EarlierSeatData | null
  isNewSeat: boolean
  /** The earlier results are already drawn in the election timeline: show only the explanation and links. */
  inTimeline?: boolean
}

/** Clearly separate from the current-seat history: older results are for a different area. */
export function EarlierSeatNote({ stateSlug, boundaryYears, earlierSeat, isNewSeat, inTimeline = false }: Props) {
  if (boundaryYears.length === 0) return null

  if (earlierSeat && earlierSeat.years.length > 0 && inTimeline) {
    return (
      <p className="mt-3 text-xs text-muted-foreground">
        {earlierSeat.reservationNote ? `${earlierSeat.reservationNote} ` : ''}Full results of the earlier seat:{' '}
        {earlierSeat.years.map((y, i) => (
          <span key={y.year}>
            {i > 0 && ' · '}
            <Link
              className="text-red-700 hover:underline"
              href={`/${stateSlug}/former-constituencies/${y.year}/${earlierSeat.formerSeatNo}`}
            >
              Full {y.year} result
            </Link>
          </span>
        ))}
      </p>
    )
  }

  if (earlierSeat && earlierSeat.years.length > 0) {
    return (
      <div className="mt-4 rounded border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
        <h3 className="text-sm font-semibold text-foreground">
          Earlier seat with the same name (before the 2008 boundary change)
        </h3>
        <p className="mt-1">
          Boundaries changed in 2008. These results are for the earlier {earlierSeat.formerName} seat, not the same
          area.
          {earlierSeat.reservationNote ? ` ${earlierSeat.reservationNote}` : ''}
        </p>
        <ul className="mt-2 divide-y divide-border">
          {earlierSeat.years.map((y) => (
            <li key={y.year} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5">
              <span className="w-10 font-semibold text-foreground">{y.year}</span>
              <span className="min-w-0 flex-1 basis-40">
                <span className="text-foreground">{y.winner}</span>{' '}
                <span className="whitespace-nowrap">
                  <span
                    className="mr-1 inline-block h-2 w-2 rounded-full align-middle"
                    style={{ backgroundColor: getPartyColor(y.party) }}
                  />
                  {y.party}
                </span>
              </span>
              <span className="tabular-nums">{y.votes.toLocaleString()} votes</span>
              <Link
                className="text-red-700 hover:underline"
                href={`/${stateSlug}/former-constituencies/${y.year}/${earlierSeat.formerSeatNo}`}
              >
                Full {y.year} result
              </Link>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (isNewSeat) {
    return (
      <p className="mt-3 text-xs text-muted-foreground">
        New seat: no earlier seat with this name existed before the 2008 delimitation, so there is no results history
        before 2012.
      </p>
    )
  }

  return (
    <p className="mt-3 text-xs text-muted-foreground">
      Results before 2012 used different constituency boundaries, so they are not listed here. See the{' '}
      {boundaryYears.map((y, i) => (
        <span key={y}>
          {i > 0 && ' and '}
          <Link className="text-red-700 hover:underline" href={`/${stateSlug}/former-constituencies/${y}`}>
            {y} results by old constituency
          </Link>
        </span>
      ))}
      .
    </p>
  )
}
