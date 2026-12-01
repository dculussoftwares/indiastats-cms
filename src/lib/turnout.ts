/**
 * Turnout figures for historic results.
 * A blank or zero value means "not known": it is never replaced by a guess.
 */
import { getStateByCode } from '@/config/states'

export function knownCount(value: unknown): number | null {
  const n = Number(value)
  return Number.isFinite(n) && n > 0 ? n : null
}

export function latestElectionYear(stateCode: string): number | null {
  const years = getStateByCode(stateCode)?.electionYears ?? []
  return years.length ? Math.max(...years) : null
}

/**
 * Whether the two counts can give a turnout figure. More votes than electors is impossible,
 * so such a record is treated as unknown (some older stored results have this).
 */
export function turnoutUsable(electors: number | null, polled: number | null): boolean {
  return electors !== null && polled !== null && electors > 0 && polled > 0 && polled <= electors
}

/**
 * Electors for one seat in one election. The assembly record holds today's electors, so it
 * may only stand in for the state's latest election, never for an older one.
 */
export function seatElectors(args: {
  recorded: unknown
  current: unknown
  year: number
  stateCode: string
}): number | null {
  return (
    knownCount(args.recorded) ??
    (args.year === latestElectionYear(args.stateCode) ? knownCount(args.current) : null)
  )
}
