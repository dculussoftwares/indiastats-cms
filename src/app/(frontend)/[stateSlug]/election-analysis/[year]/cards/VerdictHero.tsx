import { Card, CardContent } from '@/components/ui/card'
import type { ElectionAnalysisResponse } from '@/lib/electionAnalysis'
import { getPartyColor } from '@/lib/partyColors'
import { getEnglishName } from '@/utilities/bilingualName'
import { Target, TrendingUp, Award } from 'lucide-react'
import React from 'react'
import { fmtM } from './shared'
import { PartyChip } from './shared'

// ── Verdict Hero ──────────────────────────────────────────────────────────────
export function VerdictHero({ data }: { data: ElectionAnalysisResponse }) {
  const { summary } = data
  const winner = data.partyVoteShares.reduce(
    (best, p) => (p.seats > best.seats ? p : best),
    data.partyVoteShares[0],
  )
  const winnerColor = winner ? getPartyColor(winner.party) : '#BB1919'
  const majoritySeats = summary.majorityMark
  const winnerSeats = winner?.seats ?? 0
  const aboveMajority = winnerSeats - majoritySeats

  // Progress toward majority for the biggest winner
  const pct = Math.min((winnerSeats / summary.totalSeats) * 100, 100)
  const majorityPct = (majoritySeats / summary.totalSeats) * 100

  return (
    <div className="mb-8 space-y-4">
      {/* Headline */}
      <div className="border-l-4 border-red-600 pl-4">
        <h1 className="text-3xl font-bold tracking-tight">{data.year} Election Analysis</h1>
        <p className="text-muted-foreground text-sm mt-1">
          {summary.totalSeats} constituencies · {fmtM(summary.totalElectors)} electors ·{' '}
          {summary.turnoutPct === null ? 'turnout not available' : `${summary.turnoutPct}% turnout`}
          {summary.turnoutDelta != null && (
            <span
              className={`ml-2 font-bold ${summary.turnoutDelta >= 0 ? 'text-emerald-600' : 'text-red-500'}`}
            >
              ({summary.turnoutDelta >= 0 ? '+' : ''}
              {summary.turnoutDelta} pp vs {data.prevYear})
            </span>
          )}
        </p>
      </div>

      {/* Seat meter card */}
      {winner && (
        <Card className="overflow-hidden border-l-4" style={{ borderLeftColor: winnerColor }}>
          <CardContent className="pt-4 pb-5">
            <div className="flex flex-wrap gap-6 items-start">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-0.5">
                  Largest party
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold" style={{ color: winnerColor }}>
                    {winnerSeats}
                  </span>
                  <div>
                    <PartyChip party={winner.party} />
                    {aboveMajority > 0 && (
                      <p className="text-xs text-emerald-600 font-semibold mt-0.5">
                        +{aboveMajority} above majority
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Seat-count progress bar with majority line */}
              <div className="flex-1 min-w-[200px]">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>0</span>
                  <span className="text-red-600 font-semibold">Majority: {majoritySeats}</span>
                  <span>{summary.totalSeats}</span>
                </div>
                <div className="relative h-6 bg-gray-100 dark:bg-gray-800 rounded overflow-hidden">
                  {/* Winner bar */}
                  <div
                    className="absolute inset-y-0 left-0 rounded transition-all duration-1000"
                    style={{ width: `${pct}%`, backgroundColor: winnerColor }}
                  />
                  {/* Majority tick */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-red-600 z-10"
                    style={{ left: `${majorityPct}%` }}
                  />
                </div>
                <div
                  className="text-[9px] text-red-600 font-bold mt-0.5"
                  style={{
                    marginLeft: `${majorityPct}%`,
                    transform: 'translateX(-50%)',
                    display: 'inline-block',
                  }}
                >
                  ▲ {majoritySeats}
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {data.partyVoteShares
                    .filter((p) => p.seats > 0)
                    .slice(0, 6)
                    .map((p) => (
                      <span key={p.party} className="text-xs">
                        <PartyChip party={p.party} />
                        <span className="ml-1 font-semibold">{p.seats}</span>
                      </span>
                    ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 3 stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Turnout */}
        <Card>
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">
                Turnout
              </p>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-3xl font-bold">
              {summary.turnoutPct === null ? 'n/a' : `${summary.turnoutPct}%`}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {summary.turnoutPct === null
                ? 'No seat has both electors and votes polled'
                : `${fmtM(summary.votesPolled)} of ${fmtM(summary.turnoutElectors)} voted`}
              {summary.turnoutPct !== null &&
                summary.turnoutSeats < summary.totalSeats &&
                ` (${summary.turnoutSeats} of ${summary.totalSeats} seats with data)`}
            </p>
            {summary.turnoutDelta != null && (
              <p
                className={`text-sm font-semibold mt-1 ${summary.turnoutDelta >= 0 ? 'text-emerald-600' : 'text-red-500'}`}
              >
                {summary.turnoutDelta >= 0 ? '↑' : '↓'} {Math.abs(summary.turnoutDelta)} pp vs{' '}
                {data.prevYear}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Closest race */}
        <Card className="border-l-4 border-amber-400">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">
                Nail-biter
              </p>
              <Target className="h-4 w-4 text-amber-500" />
            </div>
            <p className="text-xl font-bold">
              {summary.closestMargin.toLocaleString()}
              <span className="text-sm font-normal text-muted-foreground ml-1">votes</span>
            </p>
            <p className="text-xs font-medium truncate mt-0.5">
              {getEnglishName(summary.closestConstituency)}
            </p>
            <div className="flex items-center gap-1 mt-1">
              <PartyChip party={summary.closestWinnerParty} />
              <span className="text-[10px] text-muted-foreground">beat</span>
              <PartyChip party={summary.closestRunnerParty} />
            </div>
          </CardContent>
        </Card>

        {/* Biggest mandate */}
        <Card className="border-l-4 border-emerald-500">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">
                Biggest Mandate
              </p>
              <Award className="h-4 w-4 text-emerald-500" />
            </div>
            <p className="text-xl font-bold">
              {fmtM(summary.biggestMargin)}
              <span className="text-sm font-normal text-muted-foreground ml-1">margin</span>
            </p>
            <p className="text-xs font-medium truncate mt-0.5">
              {getEnglishName(summary.biggestConstituency)}
            </p>
            <div className="flex items-center gap-1 mt-1">
              <PartyChip party={summary.biggestWinnerParty} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
