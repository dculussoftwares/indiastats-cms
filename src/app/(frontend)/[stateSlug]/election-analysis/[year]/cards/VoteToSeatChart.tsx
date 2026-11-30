import { PartyLogo } from '@/components/PartyLogo'
import { Card, CardContent } from '@/components/ui/card'
import type { ElectionAnalysisResponse } from '@/lib/electionAnalysis'
import { getPartyColor } from '@/lib/partyColors'
import React from 'react'

// ── Phase 1: Vote-to-Seat Disproportionality ──────────────────────────────────
// FPTP's "manufactured majority": a party can win 38% of votes but 60% of seats.
// The bonus/penalty (seatPct − votePct) measures democratic distortion.
export function VoteToSeatChart({
  data,
  sectionId,
}: {
  data: ElectionAnalysisResponse
  sectionId?: string
}) {
  const { partyVoteShares, summary } = data
  const totalSeats = summary.totalSeats

  // Only parties with votes or seats; cap at top 8
  const rows = partyVoteShares
    .filter((p) => p.votes > 0 || p.seats > 0)
    .slice(0, 8)
    .map((p) => {
      const seatPct = totalSeats > 0 ? Math.round((p.seats / totalSeats) * 1000) / 10 : 0
      const bonus = Math.round((seatPct - p.votePct) * 10) / 10
      return { ...p, seatPct, bonus }
    })
    .sort((a, b) => b.seatPct - a.seatPct)

  // Gallagher Index (Least Squares Index) — standard measure of disproportionality
  // LSq = sqrt( 0.5 * Σ(seatPct − votePct)² )
  const lsq =
    Math.round(
      Math.sqrt(0.5 * rows.reduce((s, r) => s + Math.pow(r.seatPct - r.votePct, 2), 0)) * 10,
    ) / 10

  const [showInfo, setShowInfo] = React.useState(false)

  return (
    <section id={sectionId}>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3">
          Vote-to-Seat Disproportionality
        </h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="text-[10px] border border-gray-300 dark:border-gray-600 rounded px-1.5 py-0.5 text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-800 flex-shrink-0"
        >
          {showInfo ? 'hide info' : 'what is this?'}
        </button>
      </div>

      {showInfo && (
        <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded text-xs space-y-1.5 text-foreground">
          <p className="font-bold text-sm">How FPTP manufactures majorities</p>
          <p>
            Under First-Past-The-Post, a party winning a plurality in many constituencies can
            convert a <span className="font-semibold">minority of votes</span> into a{' '}
            <span className="font-semibold">majority of seats</span>. This &ldquo;seat bonus&rdquo;
            amplifies the winner and punishes parties whose votes are spread thin.
          </p>
          <p>
            <span className="font-semibold">Seat bonus (green)</span> = party got more seats than
            its vote share deserved. <span className="font-semibold">Seat penalty (red)</span> =
            party got fewer seats than its vote share deserved.
          </p>
          <p>
            The <span className="font-semibold">Gallagher Index (LSq)</span> measures overall
            disproportionality: 0 = perfectly proportional; above 10 = highly disproportional. Most
            FPTP systems score 8–20. Proportional systems score 1–3.
          </p>
        </div>
      )}

      <Card>
        <CardContent className="pt-4 pb-4">
          {/* Gallagher LSq badge */}
          <div className="flex items-center gap-3 mb-5">
            <div className="text-center px-3 py-2 rounded border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 flex-shrink-0">
              <p className="text-2xl font-bold text-red-600">{lsq}</p>
              <p className="text-[9px] uppercase tracking-wide text-muted-foreground font-semibold">
                Gallagher Index
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {lsq < 5
                ? 'Relatively proportional outcome for a FPTP system.'
                : lsq < 10
                  ? 'Moderate disproportionality — typical of FPTP.'
                  : lsq < 15
                    ? 'High disproportionality — votes poorly reflected in seats.'
                    : 'Very high disproportionality — severe manufactured majority.'}
            </p>
          </div>

          {/* Legend */}
          <div className="flex gap-4 mb-3 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-2 rounded-sm bg-gray-300 dark:bg-gray-600" />
              Vote share
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-2 rounded-sm bg-current opacity-70" />
              Seat share (party colour)
            </span>
            <span className="flex items-center gap-1 ml-auto">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" /> seat bonus
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-red-500" /> seat penalty
            </span>
          </div>

          {/* Rows */}
          <div className="space-y-3">
            {rows.map((p) => {
              const color = getPartyColor(p.party)
              const maxPct = Math.max(...rows.map((r) => Math.max(r.votePct, r.seatPct)), 1)
              return (
                <div key={p.party}>
                  <div className="flex items-center gap-2 mb-0.5">
                    <div className="w-20 flex items-center gap-1 flex-shrink-0">
                      <PartyLogo party={p.party} size={14} />
                      <span className="text-[11px] font-bold truncate">{p.party}</span>
                    </div>
                    <div className="flex-1 space-y-1">
                      {/* Vote bar */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] w-8 text-right text-muted-foreground tabular-nums">
                          {p.votePct}%
                        </span>
                        <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gray-400 dark:bg-gray-500 rounded-full"
                            style={{ width: `${(p.votePct / maxPct) * 100}%` }}
                          />
                        </div>
                        <span className="text-[9px] w-16 text-muted-foreground">votes</span>
                      </div>
                      {/* Seat bar */}
                      <div className="flex items-center gap-1.5">
                        <span
                          className="text-[9px] w-8 text-right font-semibold tabular-nums"
                          style={{ color }}
                        >
                          {p.seatPct}%
                        </span>
                        <div className="flex-1 h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${(p.seatPct / maxPct) * 100}%`,
                              backgroundColor: color,
                            }}
                          />
                        </div>
                        <span className="text-[9px] w-16 font-semibold" style={{ color }}>
                          {p.seats} seats
                        </span>
                      </div>
                    </div>
                    {/* Bonus/penalty chip */}
                    <div
                      className={`flex-shrink-0 w-16 text-right text-[11px] font-bold tabular-nums ${
                        p.bonus > 0
                          ? 'text-emerald-600'
                          : p.bonus < 0
                            ? 'text-red-500'
                            : 'text-muted-foreground'
                      }`}
                    >
                      {p.bonus > 0 ? '+' : ''}
                      {p.bonus} pp
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="text-[10px] text-muted-foreground mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
            Seat share = seats won ÷ total seats × 100. Bonus = seat% − vote%. Gallagher Index (LSq)
            = √(½ × Σ(seat% − vote%)²). Higher = more disproportional.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
