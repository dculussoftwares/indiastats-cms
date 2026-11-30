import { Card, CardContent } from '@/components/ui/card'
import type { ConstituencyResult } from '@/lib/electionAnalysis'
import { getPartyColor } from '@/lib/partyColors'
import { getEnglishName } from '@/utilities/bilingualName'
import Link from 'next/link'
import React from 'react'

// ── Phase 3: District Dominance Scorecard ────────────────────────────────────
// Each district rendered as a row of colored seat-dots — immediate geographic power picture
export function DistrictDominanceCard({
  constituencies,
  stateSlug,
  sectionId,
}: {
  constituencies: ConstituencyResult[]
  stateSlug: string
  sectionId?: string
}) {
  const [showInfo, setShowInfo] = React.useState(false)

  // Group by district
  const districtMap: Record<
    string,
    { slug: string; seats: ConstituencyResult[]; parties: Record<string, number> }
  > = {}
  for (const c of constituencies) {
    const key = c.districtName
    if (!districtMap[key]) {
      districtMap[key] = { slug: c.districtSlug, seats: [], parties: {} }
    }
    districtMap[key].seats.push(c)
    const p = c.winner.party
    districtMap[key].parties[p] = (districtMap[key].parties[p] ?? 0) + 1
  }

  // Sort districts: most swept (one party holds most seats) first → most contested last
  const districts = Object.entries(districtMap)
    .map(([name, { slug, seats, parties }]) => {
      const topPartyCount = Math.max(...Object.values(parties))
      const topParty = Object.entries(parties).sort((a, b) => b[1] - a[1])[0]?.[0] ?? ''
      const dominancePct = seats.length > 0 ? topPartyCount / seats.length : 0
      // seats sorted by assembly name
      const sortedSeats = [...seats].sort((a, b) =>
        getEnglishName(a.assemblyName).localeCompare(getEnglishName(b.assemblyName)),
      )
      return { name, slug, seats: sortedSeats, parties, topParty, topPartyCount, dominancePct }
    })
    .sort((a, b) => b.dominancePct - a.dominancePct || b.seats.length - a.seats.length)

  return (
    <section id={sectionId}>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3">
          District Dominance Scorecard
        </h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="text-[10px] border border-gray-300 dark:border-gray-600 rounded px-1.5 py-0.5 text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-800 flex-shrink-0"
        >
          {showInfo ? 'hide info' : 'what is this?'}
        </button>
      </div>

      {showInfo && (
        <div className="mb-4 p-3 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded text-xs space-y-1.5">
          <p className="font-bold text-sm">Geography of political power</p>
          <p>
            Each row is a district. Each dot is an assembly constituency within that district,
            coloured by the winning party. Hovering a dot shows the constituency name.
          </p>
          <p>
            Districts are sorted by <span className="font-semibold">dominance</span> — how
            completely one party swept the district. A fully monochrome row = total sweep; a
            multicoloured row = a contested district.
          </p>
          <p>
            This instantly reveals geographic strongholds: which districts are impenetrable for the
            opposition, and which are genuinely competitive swing districts.
          </p>
        </div>
      )}

      <Card>
        <CardContent className="pt-4 pb-4">
          <div className="space-y-1.5">
            {districts.map(({ name, seats, parties, topParty, topPartyCount, dominancePct }) => {
              const topColor = getPartyColor(topParty)
              return (
                <div key={name} className="flex items-start gap-2 py-1">
                  {/* District name + dominant party */}
                  <div className="w-28 flex-shrink-0 pt-0.5">
                    <p className="text-[11px] font-semibold truncate leading-tight">
                      {getEnglishName(name)}
                    </p>
                    <p className="text-[9px] text-muted-foreground truncate">
                      {topPartyCount}/{seats.length}
                      <span className="ml-1 font-bold" style={{ color: topColor }}>
                        {topParty}
                      </span>
                    </p>
                  </div>

                  {/* Dominance bar */}
                  <div className="w-16 flex-shrink-0 pt-1.5">
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${dominancePct * 100}%`, backgroundColor: topColor }}
                      />
                    </div>
                  </div>

                  {/* Seat dots */}
                  <div className="flex flex-wrap gap-1 flex-1">
                    {seats.map((c) => {
                      const color = getPartyColor(c.winner.party)
                      const linkable = c.assemblySlug !== c.assemblyId
                      const title = `${getEnglishName(c.assemblyName)} — ${c.winner.party} (${c.marginPct}% margin)`
                      return linkable ? (
                        <Link
                          key={c.assemblyId}
                          href={`/${stateSlug}/assembly/${c.districtSlug}/${c.assemblySlug}`}
                          title={title}
                          className="w-4 h-4 rounded-full transition-transform hover:scale-125 flex-shrink-0"
                          style={{ backgroundColor: color }}
                        />
                      ) : (
                        <div
                          key={c.assemblyId}
                          title={title}
                          className="w-4 h-4 rounded-full flex-shrink-0"
                          style={{ backgroundColor: color }}
                        />
                      )
                    })}
                  </div>

                  {/* Seat count */}
                  <div className="w-6 flex-shrink-0 text-right text-[10px] text-muted-foreground pt-0.5">
                    {seats.length}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Party dot legend */}
          {(() => {
            const allParties = Array.from(new Set(constituencies.map((c) => c.winner.party))).slice(
              0,
              10,
            )
            return (
              <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                {allParties.map((p) => (
                  <span key={p} className="flex items-center gap-1 text-[10px]">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: getPartyColor(p) }}
                    />
                    {p}
                  </span>
                ))}
              </div>
            )
          })()}

          <p className="text-[10px] text-muted-foreground mt-3">
            Each dot = one assembly constituency. Hover for name + margin. Districts sorted by
            dominance (top party&apos;s seat share). Bar shows dominance %, dots show actual seats.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
