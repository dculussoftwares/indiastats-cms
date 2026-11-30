import { PartyLogo } from '@/components/PartyLogo'
import { Card, CardContent } from '@/components/ui/card'
import type { ConstituencyResult } from '@/lib/electionAnalysis'
import { getPartyColor } from '@/lib/partyColors'
import { getEnglishName } from '@/utilities/bilingualName'
import { ChevronDown, ChevronRight } from 'lucide-react'
import React from 'react'
import { AssemblyLink } from './shared'

// ── Phase 2: Plurality Winners ────────────────────────────────────────────────
// Seats won with < 50% of the valid votes — the "vote-split" phenomenon
export function PluralityWinnersCard({
  constituencies,
  stateSlug,
  sectionId,
}: {
  constituencies: ConstituencyResult[]
  stateSlug: string
  sectionId?: string
}) {
  const [showInfo, setShowInfo] = React.useState(false)
  const [expanded, setExpanded] = React.useState(false)

  // A plurality win = winner got < 50% of valid votes polled
  const pluralitySeats = constituencies.filter(
    (c) => c.votesPolled > 0 && c.winner.votes / c.votesPolled < 0.5,
  )
  const majoritySeats = constituencies.filter(
    (c) => c.votesPolled > 0 && c.winner.votes / c.votesPolled >= 0.5,
  )
  const total = constituencies.length
  const pluralityCount = pluralitySeats.length
  const pluralityPct = total > 0 ? Math.round((pluralityCount / total) * 10) / 10 : 0

  // Per-party breakdown
  const partyBreakdown: Record<string, { plurality: number; majority: number }> = {}
  for (const c of constituencies) {
    const p = c.winner.party
    if (!partyBreakdown[p]) partyBreakdown[p] = { plurality: 0, majority: 0 }
    if (c.votesPolled > 0 && c.winner.votes / c.votesPolled < 0.5) {
      partyBreakdown[p].plurality++
    } else {
      partyBreakdown[p].majority++
    }
  }
  const partyRows = Object.entries(partyBreakdown)
    .map(([party, { plurality, majority }]) => ({
      party,
      plurality,
      majority,
      total: plurality + majority,
      pluralityPct: Math.round((plurality / (plurality + majority)) * 1000) / 10,
    }))
    .filter((r) => r.total > 0)
    .sort((a, b) => b.total - a.total)
    .slice(0, 6)

  // Most extreme plurality wins (winner had lowest vote share)
  const extremePlurality = [...pluralitySeats]
    .sort((a, b) => a.winner.votes / a.votesPolled - b.winner.votes / b.votesPolled)
    .slice(0, 10)
    .map((c) => ({
      ...c,
      winnerVotePct: Math.round((c.winner.votes / c.votesPolled) * 1000) / 10,
    }))

  return (
    <section id={sectionId}>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3">
          Plurality Winners (Vote-Split Seats)
        </h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="text-[10px] border border-gray-300 dark:border-gray-600 rounded px-1.5 py-0.5 text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-800 flex-shrink-0"
        >
          {showInfo ? 'hide info' : 'what is this?'}
        </button>
      </div>

      {showInfo && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded text-xs space-y-1.5">
          <p className="font-bold text-sm">The spoiler effect in action</p>
          <p>
            A <span className="font-semibold">plurality winner</span> is a candidate who won their
            seat while receiving{' '}
            <span className="font-semibold">less than 50% of valid votes cast</span> in that
            constituency. Under FPTP, a fragmented opposition can hand seats to a minority party.
          </p>
          <p>
            Classic example: three candidates split 34% / 33% / 33% — the winner has only one-third
            of voter support yet takes the seat outright. This is the{' '}
            <span className="font-semibold">&ldquo;spoiler effect&rdquo;</span>: a third candidate
            absorbs votes that would otherwise have defeated the plurality winner.
          </p>
          <p>
            High plurality seat counts signal a fragmented opposition and explain how a party can
            build a large majority on a minority mandate.
          </p>
        </div>
      )}

      <Card>
        <CardContent className="pt-4 pb-4">
          {/* Hero stat */}
          <div className="flex flex-wrap gap-4 items-center mb-5">
            <div className="text-center px-3 py-2 rounded border border-orange-200 dark:border-orange-900 bg-orange-50 dark:bg-orange-950/30 flex-shrink-0">
              <p className="text-3xl font-bold text-orange-600">{pluralityCount}</p>
              <p className="text-[9px] uppercase tracking-wide text-muted-foreground font-semibold">
                plurality seats
              </p>
              <p className="text-[10px] text-orange-600 font-semibold">{pluralityPct}% of total</p>
            </div>
            <div className="text-center px-3 py-2 rounded border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 flex-shrink-0">
              <p className="text-3xl font-bold text-emerald-600">{majoritySeats.length}</p>
              <p className="text-[9px] uppercase tracking-wide text-muted-foreground font-semibold">
                majority seats
              </p>
              <p className="text-[10px] text-emerald-600 font-semibold">
                {total > 0 ? Math.round((majoritySeats.length / total) * 10) / 10 : 0}% of total
              </p>
            </div>
            <p className="text-xs text-muted-foreground flex-1 min-w-[140px]">
              {pluralityCount} of {total} seats were won by candidates who received less than half
              of the valid votes polled.
            </p>
          </div>

          {/* Stacked bar: majority vs plurality per party */}
          <p className="text-xs font-semibold mb-2">By party — majority vs plurality wins</p>
          <div className="space-y-2 mb-5">
            {partyRows.map((r) => {
              const color = getPartyColor(r.party)
              const maxTotal = Math.max(...partyRows.map((x) => x.total), 1)
              return (
                <div key={r.party} className="flex items-center gap-2">
                  <div className="w-16 flex items-center gap-1 flex-shrink-0">
                    <PartyLogo party={r.party} size={13} />
                    <span className="text-[11px] font-bold truncate">{r.party}</span>
                  </div>
                  <div className="flex-1 h-4 bg-gray-100 dark:bg-gray-800 rounded overflow-hidden flex">
                    {/* majority segment */}
                    <div
                      className="h-full"
                      style={{
                        width: `${(r.majority / maxTotal) * 100}%`,
                        backgroundColor: color,
                        opacity: 0.9,
                      }}
                      title={`${r.majority} majority wins`}
                    />
                    {/* plurality segment — hatched look via lower opacity */}
                    <div
                      className="h-full"
                      style={{
                        width: `${(r.plurality / maxTotal) * 100}%`,
                        backgroundColor: color,
                        opacity: 0.35,
                      }}
                      title={`${r.plurality} plurality wins`}
                    />
                  </div>
                  <div className="text-right w-32 flex-shrink-0 text-[10px]">
                    <span className="font-semibold" style={{ color }}>
                      {r.majority}
                    </span>
                    <span className="text-muted-foreground"> maj + </span>
                    <span className="font-semibold text-orange-500">{r.plurality}</span>
                    <span className="text-muted-foreground"> plur</span>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex gap-3 text-[10px] text-muted-foreground mb-5">
            <span className="flex items-center gap-1">
              <span
                className="inline-block w-3 h-2 rounded-sm bg-gray-400"
                style={{ opacity: 0.9 }}
              />
              Majority win (≥50% votes)
            </span>
            <span className="flex items-center gap-1">
              <span
                className="inline-block w-3 h-2 rounded-sm bg-gray-400"
                style={{ opacity: 0.35 }}
              />
              Plurality win (&lt;50% votes)
            </span>
          </div>

          {/* Most extreme list */}
          {extremePlurality.length > 0 && (
            <>
              <p className="text-xs font-semibold mb-2 border-t border-gray-100 dark:border-gray-800 pt-3">
                Most extreme plurality wins — lowest winner vote share
              </p>
              <div className="divide-y divide-gray-50 dark:divide-gray-800">
                {(expanded ? extremePlurality : extremePlurality.slice(0, 5)).map((c) => {
                  const color = getPartyColor(c.winner.party)
                  return (
                    <div key={c.assemblyId} className="flex items-center gap-3 py-1.5">
                      <div className="flex-1 min-w-0">
                        <AssemblyLink
                          stateSlug={stateSlug}
                          districtSlug={c.districtSlug}
                          assemblySlug={c.assemblySlug}
                          assemblyId={c.assemblyId}
                          className="text-xs font-semibold hover:underline inline-flex items-center gap-0.5"
                        >
                          {getEnglishName(c.assemblyName)}
                        </AssemblyLink>
                        <span className="text-[10px] text-muted-foreground ml-1.5">
                          {getEnglishName(c.districtName)}
                        </span>
                      </div>
                      <span
                        className="text-[11px] font-bold px-1.5 py-0.5 rounded"
                        style={{ backgroundColor: color + '22', color }}
                      >
                        {c.winner.party}
                      </span>
                      <div className="text-right flex-shrink-0">
                        <span className="text-sm font-bold text-orange-600">
                          {c.winnerVotePct}%
                        </span>
                        <span className="text-[10px] text-muted-foreground ml-1">of votes</span>
                      </div>
                    </div>
                  )
                })}
              </div>
              {extremePlurality.length > 5 && (
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="mt-2 text-[11px] text-primary hover:underline flex items-center gap-0.5"
                >
                  {expanded ? (
                    <>
                      <ChevronDown className="h-3 w-3" /> Show less
                    </>
                  ) : (
                    <>
                      <ChevronRight className="h-3 w-3" /> Show all {extremePlurality.length}
                    </>
                  )}
                </button>
              )}
            </>
          )}

          <p className="text-[10px] text-muted-foreground mt-3 pt-2 border-t border-gray-100 dark:border-gray-800">
            Plurality win = winner received &lt; 50% of valid votes polled. Majority win = ≥ 50%.
            Vote share = candidate votes ÷ total valid votes polled in that constituency.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
