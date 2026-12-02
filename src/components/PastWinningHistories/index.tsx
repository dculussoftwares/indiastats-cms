'use client'
import * as React from 'react'
import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, TrendingUp, Target, Flame, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/utilities/ui'
import { trackClicked, getPageContext } from '@/analytics'
import { useStateConfig } from '@/components/providers/StateProvider'
import { formatNumber } from '@/utilities/formatNumber'

interface Candidate {
  name: string
  party: string
  votes: number
}

interface ElectionYear {
  year: number
  winner: string
  winnerParty: string
  winnerVotes: number
  totalVoters: number
  votesPolled: number
  candidates: Candidate[]
}

/** Results of the earlier same-name seat (before the 2008 boundary change). Shown in the timeline only. */
export interface EarlierSeatTimeline {
  formerName: string
  years: ElectionYear[]
}

interface PastWinningHistoriesProps {
  electionHistory: ElectionYear[]
  /** Never used for the stats cards: those cover the current seat only. */
  earlierSeat?: EarlierSeatTimeline | null
}


// Calculate quick stats
function calculateStats(electionHistory: ElectionYear[]) {
  const sorted = [...electionHistory].sort((a, b) => a.year - b.year)

  // Find longest streak (prefer most recent streak if counts are equal)
  let maxStreak = { party: '', count: 0, startYear: 0, endYear: 0 }
  let currentStreak = { party: '', count: 0, startYear: 0 }

  sorted.forEach((election, idx) => {
    if (election.winnerParty === currentStreak.party) {
      currentStreak.count++
    } else {
      // Use >= to prefer the most recent streak when counts are equal
      if (currentStreak.count >= maxStreak.count && currentStreak.count > 0) {
        maxStreak = { ...currentStreak, endYear: sorted[idx - 1]?.year || currentStreak.startYear }
      }
      currentStreak = { party: election.winnerParty, count: 1, startYear: election.year }
    }
  })
  // Use >= to prefer the most recent streak
  if (currentStreak.count >= maxStreak.count && currentStreak.count > 0) {
    maxStreak = { ...currentStreak, endYear: sorted[sorted.length - 1].year }
  }

  // Find closest race
  let closestRace = { year: 0, margin: Infinity, winner: '', runnerUp: '' }
  sorted.forEach((election) => {
    if (election.candidates.length >= 2) {
      const margin = election.winnerVotes - election.candidates[1].votes
      if (margin < closestRace.margin && margin > 0) {
        closestRace = {
          year: election.year,
          margin,
          winner: election.winnerParty,
          runnerUp: election.candidates[1].party,
        }
      }
    }
  })

  // Find biggest landslide
  let landslide = { year: 0, margin: 0, party: '' }
  sorted.forEach((election) => {
    if (election.candidates.length >= 2) {
      const margin = election.winnerVotes - election.candidates[1].votes
      if (margin > landslide.margin) {
        landslide = { year: election.year, margin, party: election.winnerParty }
      }
    }
  })

  return { longestStreak: maxStreak, closestRace, landslide, totalElections: sorted.length }
}

export function PastWinningHistories({ electionHistory, earlierSeat }: PastWinningHistoriesProps) {
  const state = useStateConfig()
  const [expandedYear, setExpandedYear] = useState<number | null>(null)

  const getPartyColor = (party: string): string => {
    return state.partyColors[party] || '#607d8b'
  }

  if (!electionHistory || electionHistory.length === 0) return null

  const sortedHistory = [...electionHistory].sort((a, b) => b.year - a.year)
  const stats = calculateStats(electionHistory)

  // current seat first, then (after a divider) the earlier seat; stats above use the current seat only
  const earlierSorted = [...(earlierSeat?.years ?? [])].sort((a, b) => b.year - a.year)
  const earlierYearSet = new Set(earlierSorted.map((e) => e.year))
  const timelineItems = [
    ...sortedHistory.map((election) => ({ election, earlier: false, firstEarlier: false })),
    ...earlierSorted.map((election, i) => ({ election, earlier: true, firstEarlier: i === 0 })),
  ]

  const toggleExpanded = (year: number) => {
    const isOpening = expandedYear !== year
    if (isOpening) {
      const pageContext = getPageContext()
      trackClicked({
        name: 'button',
        page_name: pageContext.page_name || 'Election Data',
        button_name: 'expand_election_year',
        button_label: `Expand ${year}`,
      })
    }
    setExpandedYear(expandedYear === year ? null : year)
  }

  return (
    <div className="space-y-6">
      {/* Timeline */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Election Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Horizontal scrollable timeline */}
          <div className="overflow-x-auto overflow-y-visible py-4 px-2 -mx-2">
            <div className="flex gap-4 min-w-max px-2">
              {timelineItems.map(({ election, earlier, firstEarlier }) => {
                const partyColor = getPartyColor(election.winnerParty)
                const isExpanded = expandedYear === election.year
                const margin =
                  election.candidates.length >= 2
                    ? election.winnerVotes - election.candidates[1].votes
                    : 0
                // unknown votes polled stays unknown: the candidate list here is only the top few
                const marginPercent =
                  election.votesPolled > 0
                    ? ((margin / election.votesPolled) * 100).toFixed(1)
                    : null

                return (
                  <React.Fragment key={election.year}>
                  {firstEarlier && (
                    <div className="flex flex-col items-center self-stretch px-1" aria-label="2008 boundary change">
                      <div className="flex-1 border-l-2 border-dashed border-muted-foreground/40" />
                      <span className="my-2 max-w-[5.5rem] text-center text-[10px] uppercase tracking-wide text-muted-foreground">
                        2008 boundary change
                      </span>
                      <div className="flex-1 border-l-2 border-dashed border-muted-foreground/40" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'flex flex-col items-center cursor-pointer transition-all duration-300',
                      'hover:scale-105 group relative',
                      isExpanded && 'scale-110 z-10',
                    )}
                    onClick={() => toggleExpanded(election.year)}
                  >
                    {/* Selection highlight background */}
                    {isExpanded && (
                      <div
                        className="absolute inset-0 -m-2 rounded-xl opacity-20 animate-pulse"
                        style={{ backgroundColor: partyColor }}
                      />
                    )}

                    {/* Year pill with party color */}
                    <div
                      className={cn(
                        'px-4 py-2 rounded-full text-white font-bold text-sm shadow-lg transition-all',
                        isExpanded && 'ring-4 ring-offset-2 ring-offset-background shadow-xl',
                      )}
                      style={{
                        backgroundColor: partyColor,
                        boxShadow: isExpanded
                          ? `0 0 20px ${partyColor}80, 0 4px 12px rgba(0,0,0,0.3)`
                          : undefined,
                      }}
                    >
                      {election.year}
                    </div>
                    {earlier && (
                      <span className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground">old seat</span>
                    )}

                    {/* Connecting line */}
                    <div
                      className={cn('w-1 transition-all', isExpanded ? 'h-6' : 'h-4')}
                      style={{ backgroundColor: partyColor }}
                    />

                    {/* Party logo */}
                    <div
                      className={cn(
                        'rounded-lg bg-card border-2 shadow-md flex items-center justify-center overflow-hidden transition-all',
                        'group-hover:shadow-lg',
                        isExpanded ? 'w-16 h-16 border-4 shadow-xl' : 'w-12 h-12',
                      )}
                      style={{
                        borderColor: partyColor,
                        boxShadow: isExpanded ? `0 0 16px ${partyColor}60` : undefined,
                      }}
                    >
                      <Image
                        src={`/images/${election.winnerParty}.png`}
                        alt={election.winnerParty}
                        width={isExpanded ? 48 : 36}
                        height={isExpanded ? 48 : 36}
                        className="object-contain"
                        onError={(e) => {
                          // no logo for this party: show its code instead. The image stays in the DOM (hidden), so a
                          // repeated error event can never find a detached parent.
                          const img = e.currentTarget
                          img.style.display = 'none'
                          const parent = img.parentElement
                          if (!parent || parent.querySelector('[data-logo-fallback]')) return
                          const label = document.createElement('span')
                          label.dataset.logoFallback = 'true'
                          label.className = 'font-bold text-sm'
                          label.textContent = election.winnerParty
                          parent.appendChild(label)
                        }}
                      />
                    </div>

                    {/* Margin indicator */}
                    <Badge
                      variant="secondary"
                      className={cn(
                        'mt-2 text-xs transition-all',
                        isExpanded && 'text-sm font-bold',
                      )}
                      style={{
                        backgroundColor: isExpanded ? partyColor : `${partyColor}20`,
                        color: isExpanded ? 'white' : partyColor,
                        borderColor: partyColor,
                      }}
                    >
                      {marginPercent === null ? 'n/a' : `+${marginPercent}%`}
                    </Badge>

                    {/* Expand indicator - always visible when selected */}
                    <div
                      className={cn(
                        'mt-1 transition-all',
                        isExpanded ? 'text-foreground' : 'text-muted-foreground',
                      )}
                      style={{ color: isExpanded ? partyColor : undefined }}
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </div>
                  </div>
                  </React.Fragment>
                )
              })}
            </div>
          </div>

          {earlierSeat && earlierSorted.length > 0 && (
            <p className="text-xs text-muted-foreground">
              Elections before the dashed line are for the current seat. Those after it are for the earlier{' '}
              {earlierSeat.formerName} seat: boundaries changed in 2008, so it is not the same area.
            </p>
          )}

          {/* Expanded Details */}
          {expandedYear && (
            <div className="mt-4 pt-4 border-t animate-in slide-in-from-top-2 duration-200">
              {earlierSeat && earlierYearSet.has(expandedYear) && (
                <p className="mb-3 rounded bg-muted/50 p-2 text-xs text-muted-foreground">
                  This result is for the earlier {earlierSeat.formerName} seat, before the 2008 boundary change. It is not
                  the same area as the current seat.
                </p>
              )}
              {timelineItems
                .map((t) => t.election)
                .filter((e) => e.year === expandedYear)
                .map((election) => {
                  const partyColor = getPartyColor(election.winnerParty)
                  return (
                    <div key={election.year} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Year and Stats */}
                      <div className="flex flex-col items-center justify-center space-y-2 md:border-r">
                        <p className="text-4xl font-bold" style={{ color: partyColor }}>
                          {election.year}
                        </p>
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">
                            {election.votesPolled > 0
                              ? `${formatNumber(election.votesPolled)} votes polled`
                              : 'Votes polled not available'}
                          </p>
                          {election.totalVoters > 0 && (
                            <p className="text-xs text-muted-foreground">
                              of {formatNumber(election.totalVoters)} total voters
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Winner */}
                      <div className="flex flex-col items-center space-y-3 md:border-r">
                        <Badge className="bg-green-600">Winner</Badge>
                        <div
                          className="w-16 h-16 rounded-full overflow-hidden border-4 shadow-lg"
                          style={{ borderColor: partyColor }}
                        >
                          <Image
                            src={`/images/${election.winnerParty}.png`}
                            alt={election.winnerParty}
                            width={64}
                            height={64}
                            className="object-contain w-full h-full p-2 bg-white"
                          />
                        </div>
                        <Badge variant="outline">{election.winnerParty}</Badge>
                        <p className="font-medium text-center text-sm">{election.winner}</p>
                        <p className="text-lg font-bold" style={{ color: partyColor }}>
                          {formatNumber(election.winnerVotes)} votes
                        </p>
                      </div>

                      {/* Runner-ups */}
                      <div className="space-y-4">
                        {election.candidates.slice(1, 3).map((candidate, idx) => {
                          const voteDiff = election.winnerVotes - candidate.votes
                          const runnerColor = getPartyColor(candidate.party)

                          return (
                            <div
                              key={idx}
                              className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                            >
                              <Badge variant="secondary">{idx === 0 ? '2nd' : '3rd'}</Badge>
                              <div
                                className="w-10 h-10 rounded-lg overflow-hidden border-2"
                                style={{ borderColor: runnerColor }}
                              >
                                <Image
                                  src={`/images/${candidate.party}.png`}
                                  alt={candidate.party}
                                  width={40}
                                  height={40}
                                  className="object-contain w-full h-full p-1 bg-white"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm truncate">{candidate.name}</p>
                                <p className="text-xs text-muted-foreground">{candidate.party}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-medium text-sm">
                                  {formatNumber(candidate.votes)}
                                </p>
                                <Badge variant="destructive" className="text-xs">
                                  -{formatNumber(voteDiff)}
                                </Badge>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats Summary */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 border-amber-500/20">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500/20 rounded-lg">
                <Flame className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Longest Streak</p>
                <p className="font-bold text-lg">{stats.longestStreak.party}</p>
                <p className="text-xs text-muted-foreground">
                  {stats.longestStreak.count} wins ({stats.longestStreak.startYear}-
                  {stats.longestStreak.endYear})
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/10 to-red-600/5 border-red-500/20">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/20 rounded-lg">
                <Target className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Closest Race</p>
                <p className="font-bold text-lg">{stats.closestRace.year}</p>
                <p className="text-xs text-muted-foreground">
                  Margin: {formatNumber(stats.closestRace.margin)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Biggest Landslide</p>
                <p className="font-bold text-lg">{stats.landslide.party}</p>
                <p className="text-xs text-muted-foreground">
                  {stats.landslide.year} (+{formatNumber(stats.landslide.margin)})
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Trophy className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Elections</p>
                <p className="font-bold text-lg">{stats.totalElections}</p>
                <p className="text-xs text-muted-foreground">
                  Since {sortedHistory[sortedHistory.length - 1]?.year}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default PastWinningHistories
