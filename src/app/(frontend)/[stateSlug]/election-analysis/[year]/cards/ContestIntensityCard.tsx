import { Card, CardContent } from '@/components/ui/card'
import type { ConstituencyResult } from '@/lib/electionAnalysis'
import { getPartyColor } from '@/lib/partyColors'
import { getEnglishName } from '@/utilities/bilingualName'
import React from 'react'

// ── Phase 5: Contest Intensity ────────────────────────────────────────────────
// How crowded were the races? numCandidates histogram + multi-cornered contest breakdown
export function ContestIntensityCard({
  constituencies,
  sectionId,
}: {
  constituencies: ConstituencyResult[]
  sectionId?: string
}) {
  const [showInfo, setShowInfo] = React.useState(false)

  // Bucket by candidate count
  const buckets = [
    { label: '2–3', min: 2, max: 3, seats: [] as ConstituencyResult[] },
    { label: '4–6', min: 4, max: 6, seats: [] as ConstituencyResult[] },
    { label: '7–10', min: 7, max: 10, seats: [] as ConstituencyResult[] },
    { label: '11+', min: 11, max: 999, seats: [] as ConstituencyResult[] },
  ]
  for (const c of constituencies) {
    const n = c.numCandidates ?? 0
    const bucket = buckets.find((b) => n >= b.min && n <= b.max)
    if (bucket) bucket.seats.push(c)
  }

  const total = constituencies.length
  const maxBucket = Math.max(...buckets.map((b) => b.seats.length), 1)

  // Average margin per bucket — more candidates → tighter margin?
  const bucketStats = buckets.map((b) => {
    const avgMarginPct =
      b.seats.length > 0
        ? Math.round((b.seats.reduce((s, c) => s + c.marginPct, 0) / b.seats.length) * 10) / 10
        : 0
    const avgCandidates =
      b.seats.length > 0
        ? Math.round(
            (b.seats.reduce((s, c) => s + (c.numCandidates ?? 0), 0) / b.seats.length) * 10,
          ) / 10
        : 0
    return { ...b, avgMarginPct, avgCandidates }
  })

  // Overall stats
  const allCandidates = constituencies.map((c) => c.numCandidates ?? 0)
  const avgCandidatesOverall =
    allCandidates.length > 0
      ? Math.round((allCandidates.reduce((s, n) => s + n, 0) / allCandidates.length) * 10) / 10
      : 0
  const maxCandidates = Math.max(...allCandidates)
  const mostContested = constituencies
    .filter((c) => (c.numCandidates ?? 0) === maxCandidates)
    .map((c) => getEnglishName(c.assemblyName))
    .join(', ')

  // Top 5 most contested (most candidates)
  const mostContestedList = [...constituencies]
    .sort((a, b) => (b.numCandidates ?? 0) - (a.numCandidates ?? 0))
    .slice(0, 5)

  return (
    <section id={sectionId}>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3">Contest Intensity</h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="text-[10px] border border-gray-300 dark:border-gray-600 rounded px-1.5 py-0.5 text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-800 flex-shrink-0"
        >
          {showInfo ? 'hide info' : 'what is this?'}
        </button>
      </div>

      {showInfo && (
        <div className="mb-4 p-3 bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded text-xs space-y-1.5">
          <p className="font-bold text-sm">How crowded were the races?</p>
          <p>
            The number of candidates per constituency is a proxy for how{' '}
            <span className="font-semibold">contested</span> an election is. More candidates often
            mean more vote-splitting, smaller winning margins, and a higher chance of a plurality
            (not majority) winner.
          </p>
          <p>
            <span className="font-semibold">2–3 candidates</span>: head-to-head or near-direct
            contest — winner likely gets a clearer mandate.{' '}
            <span className="font-semibold">7+ candidates</span>: highly fragmented field — a winner
            can prevail with just 25–30% of the vote.
          </p>
          <p>
            The chart also shows average winning margin per bucket: does a more crowded field
            actually produce closer results?
          </p>
        </div>
      )}

      <Card>
        <CardContent className="pt-4 pb-4">
          {/* Header stats */}
          <div className="flex flex-wrap gap-4 mb-5">
            <div className="text-center px-3 py-2 rounded border border-indigo-200 dark:border-indigo-900 bg-indigo-50 dark:bg-indigo-950/30 flex-shrink-0">
              <p className="text-2xl font-bold text-indigo-600">{avgCandidatesOverall}</p>
              <p className="text-[9px] uppercase tracking-wide text-muted-foreground font-semibold">
                avg candidates
              </p>
            </div>
            <div className="text-center px-3 py-2 rounded border border-gray-200 dark:border-gray-700 flex-shrink-0">
              <p className="text-2xl font-bold">{maxCandidates}</p>
              <p className="text-[9px] uppercase tracking-wide text-muted-foreground font-semibold">
                most in one seat
              </p>
              <p className="text-[9px] text-muted-foreground truncate max-w-[100px]">
                {mostContested}
              </p>
            </div>
          </div>

          {/* Histogram + margin overlay */}
          <p className="text-xs font-semibold mb-3">Seats by candidate count</p>
          <div className="space-y-2.5 mb-4">
            {bucketStats.map((b) => {
              const pct = total > 0 ? Math.round((b.seats.length / total) * 10) / 10 : 0
              return (
                <div key={b.label} className="flex items-center gap-2">
                  <span className="w-10 text-[11px] font-bold text-center flex-shrink-0">
                    {b.label}
                  </span>
                  <div className="flex-1 h-6 bg-gray-100 dark:bg-gray-800 rounded overflow-hidden relative">
                    <div
                      className="h-full bg-indigo-400 dark:bg-indigo-600 rounded"
                      style={{ width: `${(b.seats.length / maxBucket) * 100}%` }}
                    />
                    {/* Inline label */}
                    {b.seats.length > 0 && (
                      <span className="absolute left-2 top-0 bottom-0 flex items-center text-[10px] font-bold text-white">
                        {b.seats.length} seats
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-muted-foreground w-10 text-right flex-shrink-0">
                    {pct}%
                  </span>
                  {/* Avg margin chip */}
                  {b.seats.length > 0 && (
                    <div className="text-right flex-shrink-0 w-24">
                      <span className="text-[11px] font-semibold tabular-nums">
                        {b.avgMarginPct}%
                      </span>
                      <span className="text-[9px] text-muted-foreground ml-0.5">avg margin</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Most contested top 5 */}
          <p className="text-xs font-semibold mb-2 border-t border-gray-100 dark:border-gray-800 pt-3">
            Most contested constituencies
          </p>
          <div className="divide-y divide-gray-50 dark:divide-gray-800">
            {mostContestedList.map((c) => {
              const label = getEnglishName(c.assemblyName)
              const color = getPartyColor(c.winner.party)
              return (
                <div key={c.assemblyId} className="flex items-center gap-3 py-1.5">
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-semibold">{label}</span>
                    <span className="text-[10px] text-muted-foreground ml-1.5">
                      {getEnglishName(c.districtName)}
                    </span>
                  </div>
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded flex-shrink-0"
                    style={{ backgroundColor: color + '22', color }}
                  >
                    {c.winner.party}
                  </span>
                  <div className="text-right flex-shrink-0 w-20">
                    <span className="text-sm font-bold text-indigo-600">
                      {c.numCandidates ?? 0}
                    </span>
                    <span className="text-[10px] text-muted-foreground ml-0.5">candidates</span>
                  </div>
                  <div className="text-right flex-shrink-0 w-16">
                    <span className="text-xs tabular-nums">{c.marginPct}%</span>
                    <span className="text-[9px] text-muted-foreground ml-0.5">margin</span>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="text-[10px] text-muted-foreground mt-3 pt-2 border-t border-gray-100 dark:border-gray-800">
            Candidate count per constituency from election records. Avg margin = average winning
            margin % within each bucket. More candidates → tends toward smaller margins.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
