import { PartyLogo } from '@/components/PartyLogo'
import { Card, CardContent } from '@/components/ui/card'
import type { ConstituencyResult } from '@/lib/electionAnalysis'
import { getPartyColor } from '@/lib/partyColors'
import { getEnglishName } from '@/utilities/bilingualName'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import React from 'react'
import { AssemblyLink } from './shared'

// ── Phase 4: Runner-Up Party Analysis ────────────────────────────────────────
// The "eternal bridesmaid" story — which parties keep finishing second?
export function RunnerUpCard({
  constituencies,
  stateSlug,
  sectionId,
}: {
  constituencies: ConstituencyResult[]
  stateSlug: string
  sectionId?: string
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [showInfo, setShowInfo] = React.useState(false)
  const [showAll, setShowAll] = React.useState(false)

  const selectedParty = searchParams.get('runnerParty')

  function selectParty(party: string | null) {
    const params = new URLSearchParams(searchParams.toString())
    if (party) {
      params.set('runnerParty', party)
    } else {
      params.delete('runnerParty')
    }
    router.replace(`${pathname}?${params.toString()}#runner-up`, { scroll: false })
    setShowAll(false)
  }

  // Tally runner-up finishes + margins per party
  const runnerMap: Record<
    string,
    { count: number; margins: number[]; seats: ConstituencyResult[] }
  > = {}
  for (const c of constituencies) {
    if (!c.runnerUp.party) continue
    const p = c.runnerUp.party
    if (!runnerMap[p]) runnerMap[p] = { count: 0, margins: [], seats: [] }
    runnerMap[p].count++
    runnerMap[p].margins.push(c.margin)
    runnerMap[p].seats.push(c)
  }

  const rows = Object.entries(runnerMap)
    .map(([party, { count, margins, seats }]) => {
      const avgMargin = Math.round(margins.reduce((s, m) => s + m, 0) / margins.length)
      const minMargin = Math.min(...margins)
      // Near-misses: ALL, sorted smallest margin first
      const nearMisses = [...seats].sort((a, b) => a.margin - b.margin)
      return { party, count, avgMargin, minMargin, nearMisses }
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 7)

  const selectedData = selectedParty ? rows.find((r) => r.party === selectedParty) : null
  const maxCount = Math.max(...rows.map((r) => r.count), 1)

  return (
    <section id={sectionId}>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3">
          Runner-Up Party Analysis
        </h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="text-[10px] border border-gray-300 dark:border-gray-600 rounded px-1.5 py-0.5 text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-800 flex-shrink-0"
        >
          {showInfo ? 'hide info' : 'what is this?'}
        </button>
      </div>

      {showInfo && (
        <div className="mb-4 p-3 bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 rounded text-xs space-y-1.5">
          <p className="font-bold text-sm">The &ldquo;eternal bridesmaid&rdquo; story</p>
          <p>
            A party that consistently finishes second — rather than winning — tells a story of
            <span className="font-semibold"> structural opposition weakness</span>. Coming 2nd in 80
            seats with an average margin of 9,000 votes means that party was beaten across the
            board, but by a relatively consistent amount.
          </p>
          <p>
            <span className="font-semibold">Average losing margin</span> = how much the runner-up
            lost by on average. A low average margin despite many runner-up finishes means the party
            nearly won everywhere — a sign of vote fragmentation rather than genuine weakness.
          </p>
          <p>
            <span className="font-semibold">Minimum margin</span> = the closest they came to
            winning. Click a party row to see their narrowest near-miss constituencies.
          </p>
        </div>
      )}

      <Card>
        <CardContent className="pt-4 pb-4">
          <div className="space-y-2.5">
            {rows.map((r) => {
              const color = getPartyColor(r.party)
              const isSelected = selectedParty === r.party
              return (
                <div key={r.party}>
                  <button
                    onClick={() => selectParty(isSelected ? null : r.party)}
                    className={`w-full flex items-center gap-3 rounded p-1.5 transition-colors text-left ${
                      isSelected
                        ? 'bg-gray-100 dark:bg-gray-800 ring-1 ring-gray-300 dark:ring-gray-600'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800/40'
                    }`}
                  >
                    <div className="w-16 flex items-center gap-1 flex-shrink-0">
                      <PartyLogo party={r.party} size={13} />
                      <span className="text-[11px] font-bold truncate">{r.party}</span>
                    </div>
                    {/* Bar */}
                    <div className="flex-1 h-4 bg-gray-100 dark:bg-gray-800 rounded overflow-hidden">
                      <div
                        className="h-full rounded"
                        style={{
                          width: `${(r.count / maxCount) * 100}%`,
                          backgroundColor: color,
                          opacity: 0.7,
                        }}
                      />
                    </div>
                    {/* Stats */}
                    <div className="flex gap-3 flex-shrink-0 text-right">
                      <div>
                        <p className="text-sm font-bold" style={{ color }}>
                          {r.count}
                        </p>
                        <p className="text-[9px] text-muted-foreground">runner-ups</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold tabular-nums">
                          {r.avgMargin.toLocaleString()}
                        </p>
                        <p className="text-[9px] text-muted-foreground">avg margin</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-amber-600 tabular-nums">
                          {r.minMargin.toLocaleString()}
                        </p>
                        <p className="text-[9px] text-muted-foreground">closest loss</p>
                      </div>
                      {isSelected ? (
                        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground self-center" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground self-center" />
                      )}
                    </div>
                  </button>

                  {/* Near-misses accordion — all rows, with show more/less */}
                  {isSelected && selectedData && (
                    <div className="mt-1 ml-2 border border-gray-100 dark:border-gray-800 rounded">
                      <div className="px-3 py-1.5 bg-amber-50 dark:bg-amber-950/30 rounded-t flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                          Near Misses — {selectedData.nearMisses.length} constituencies
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          margin ↑ smallest first
                        </span>
                      </div>
                      <div className="divide-y divide-gray-50 dark:divide-gray-800">
                        {(showAll
                          ? selectedData.nearMisses
                          : selectedData.nearMisses.slice(0, 12)
                        ).map((c) => {
                          const winColor = getPartyColor(c.winner.party)
                          return (
                            <div key={c.assemblyId} className="flex items-center gap-2 px-3 py-1.5">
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
                                className="text-[10px] font-bold px-1.5 py-0.5 rounded flex-shrink-0"
                                style={{ backgroundColor: winColor + '22', color: winColor }}
                              >
                                {c.winner.party}
                              </span>
                              <div className="text-right flex-shrink-0 w-24">
                                <span className="text-xs font-bold text-amber-600 tabular-nums">
                                  {c.margin.toLocaleString()}
                                </span>
                                <span className="text-[9px] text-muted-foreground ml-0.5">
                                  votes
                                </span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      {selectedData.nearMisses.length > 12 && (
                        <button
                          onClick={() => setShowAll(!showAll)}
                          className="w-full py-2 text-[11px] text-primary hover:bg-gray-50 dark:hover:bg-gray-800/40 flex items-center justify-center gap-1 border-t border-gray-100 dark:border-gray-800"
                        >
                          {showAll ? (
                            <>
                              <ChevronDown className="h-3 w-3" /> Show less
                            </>
                          ) : (
                            <>
                              <ChevronRight className="h-3 w-3" /> Show all{' '}
                              {selectedData.nearMisses.length}
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <p className="text-[10px] text-muted-foreground mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
            Runner-up = finished 2nd by vote count. Avg margin = average votes by which runner-up
            lost. Click a party to see their closest near-miss constituencies.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
