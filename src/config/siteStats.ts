/**
 * Site-wide headline stats: one source of truth for the per-state counts quoted in
 * structured data (JsonLd), the About page and llms.txt / llms-full.txt.
 *
 * Every value is derived from the state configs in `src/config/states/` — nothing is
 * hardcoded here. Booth and elector figures are the rounded labels the state configs
 * already publish (e.g. "50,000+", "6+ crore"); exact counts come from the database at
 * render time where a page needs them.
 */
import { getAllStates } from './states'

export const SITE_URL = 'https://indiastats.org'

export interface StateStats {
  code: string
  slug: string
  name: string
  assemblies: number
  districts: number
  /** Rounded booth label from the state config, e.g. "50,000+" */
  boothsLabel: string
  /** Rounded registered-elector label from the state config, e.g. "6+ crore" */
  electorsLabel: string
  historyStartYear: number
  /** Latest assembly election year listed in the state config */
  latestElectionYear: number
}

export const STATE_STATS: StateStats[] = getAllStates().map((s) => ({
  code: s.code,
  slug: s.slug,
  name: s.name,
  assemblies: s.assemblyCount,
  districts: s.districtCount,
  boothsLabel: s.boothCountLabel,
  electorsLabel: s.voterCountLabel,
  historyStartYear: s.historyStartYear,
  latestElectionYear: Math.max(...s.electionYears),
}))

export const SITE_TOTALS = {
  states: STATE_STATS.length,
  assemblies: STATE_STATS.reduce((n, s) => n + s.assemblies, 0),
  districts: STATE_STATS.reduce((n, s) => n + s.districts, 0),
  historyStartYear: Math.min(...STATE_STATS.map((s) => s.historyStartYear)),
  latestElectionYear: Math.max(...STATE_STATS.map((s) => s.latestElectionYear)),
}

/** "Tamil Nadu and Uttar Pradesh" */
export const STATE_NAMES_TEXT = joinWithAnd(STATE_STATS.map((s) => s.name))

/** "234 Tamil Nadu seats (38 districts) and 403 Uttar Pradesh seats (75 districts)" */
export const STATE_COVERAGE_TEXT = joinWithAnd(
  STATE_STATS.map((s) => `${s.assemblies} ${s.name} seats (${s.districts} districts)`),
)

function joinWithAnd(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}
