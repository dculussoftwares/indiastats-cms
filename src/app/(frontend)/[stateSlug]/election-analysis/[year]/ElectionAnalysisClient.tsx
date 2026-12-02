'use client'
import * as React from 'react'
import { useRouter } from 'next/navigation'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Users, Zap } from 'lucide-react'
import { MandateMeter } from '@/components/MandateMeter'
import { SeatFlipSankey } from '@/components/SeatFlipSankey'
import { MarginScatterPlot } from '@/components/MarginScatterPlot'
import { ConstituencyLeaderboard } from '@/components/ConstituencyLeaderboard'
import { WaveTimeline } from '@/components/WaveTimeline'
import { GenderDistrictChart } from '@/components/GenderDistrictChart'
import { HemicycleChart } from '@/components/HemicycleChart'
import { trackViewed, setPageContext, PAGE_NAMES } from '@/analytics'
import { ElectionAnalysisMap } from '@/components/ElectionAnalysisMap'
import type { ElectionAnalysisResponse } from '@/app/api/election-analysis/route'
import { VerdictHero } from './cards/VerdictHero'
import { ContestIntensityCard } from './cards/ContestIntensityCard'
import { RunnerUpCard } from './cards/RunnerUpCard'
import { ClosestMarginByPartyCard } from './cards/ClosestMarginByPartyCard'
import { DistrictDominanceCard } from './cards/DistrictDominanceCard'
import { PluralityWinnersCard } from './cards/PluralityWinnersCard'
import { VoteToSeatChart } from './cards/VoteToSeatChart'
import { SecondPlaceCard } from './cards/SecondPlaceCard'
import { ThirdPlaceCard } from './cards/ThirdPlaceCard'
import { LostDepositsCard } from './cards/LostDepositsCard'

interface ElectionAnalysisClientProps {
  data: ElectionAnalysisResponse
  stateSlug: string
  stateCode: string
  availableYears: number[]
}

// ── Main client component ─────────────────────────────────────────────────────
export function ElectionAnalysisClient({
  data,
  stateSlug,
  stateCode,
  availableYears,
}: ElectionAnalysisClientProps) {
  const router = useRouter()

  // Auto-scroll to the section referenced by the hash once the page has hydrated.
  // This is needed because client components mount after the browser's native
  // hash scroll fires, so sections with dynamic content are missed.
  React.useEffect(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash.slice(1) : ''
    if (!hash) return
    // Small delay to ensure all sections have rendered
    const id = setTimeout(() => {
      const el = document.getElementById(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 300)
    return () => clearTimeout(id)
  }, [])

  React.useEffect(() => {
    setPageContext({
      page_name: PAGE_NAMES.ELECTION_ANALYSIS,
      page_url: typeof window !== 'undefined' ? window.location.href : undefined,
      page_path: typeof window !== 'undefined' ? window.location.pathname : undefined,
    })
    trackViewed({
      name: 'election_analysis_page',
      page_name: PAGE_NAMES.ELECTION_ANALYSIS,
      page_type: 'other',
    })
  }, [])

  // Pre-2008 seats: no map shapes, district profiles or current-seat links exist for them.
  const former = data.boundary === 'former'

  const handleYearChange = (value: string) => {
    router.push(`/${stateSlug}/election-analysis/${value}`)
  }

  return (
    <div className="space-y-8 mt-4">
      {/* Year selector */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-muted-foreground">Election year:</span>
        <Select value={String(data.year)} onValueChange={handleYearChange}>
          <SelectTrigger className="w-[120px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {availableYears
              .slice()
              .reverse()
              .map((y) => (
                <SelectItem key={y} value={String(y)}>
                  {y}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>

      {former && (
        <div
          role="note"
          className="border border-border border-l-4 border-l-red-600 rounded bg-white dark:bg-transparent p-3 text-sm text-muted-foreground"
        >
          <span className="font-semibold text-foreground">Pre-2008 constituencies.</span> The{' '}
          {data.year} election was held on the old assembly seats, before the 2008 delimitation.
          These seats are not comparable seat-by-seat with 2012 onward.{' '}
          {data.prevYear
            ? `Seat flips and comparisons are against ${data.prevYear}, which used the same seats; statewide vote shares are shown as a trend across elections.`
            : 'No earlier election on these seats is available, so there are no seat flips or comparisons.'}{' '}
          Maps and district views are not shown because they need current boundaries.
        </div>
      )}

      {/* ① The Verdict */}
      <VerdictHero data={data} />

      {/* ① Map — constituency results coloured by winning party */}
      {!former && (
        <section id="results-map">
          <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">
            Constituency Results Map
          </h2>
          <ElectionAnalysisMap
            constituencies={data.constituencies}
            stateSlug={stateSlug}
            year={data.year}
          />
        </section>
      )}

      {/* ② Parliament Hemicycle */}
      <section id="seat-distribution">
        <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">Seat Distribution</h2>
        <HemicycleChart
          partyVoteShares={data.partyVoteShares}
          totalSeats={data.summary.totalSeats}
          majorityMark={data.summary.majorityMark}
          year={data.year}
        />
      </section>

      {/* ③ Vote-to-Seat Disproportionality */}
      <VoteToSeatChart data={data} sectionId="vote-to-seat" />

      {/* ④ Mandate Meter */}
      <section id="vote-share">
        <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">Vote Share</h2>
        <MandateMeter
          partyVoteShares={data.partyVoteShares}
          year={data.year}
          prevYear={data.prevYear}
        />
      </section>

      {/* ③ Power Shift Sankey */}
      {data.seatFlips && data.seatFlips.length > 0 && data.prevYear && (
        <section id="seat-flips">
          <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">Seat Flips</h2>
          <SeatFlipSankey
            seatFlips={data.seatFlips}
            year={data.year}
            prevYear={data.prevYear}
            stateSlug={stateSlug}
          />
        </section>
      )}

      {/* ④ Wave Timeline */}
      {data.waveTimeline && data.waveTimeline.length >= 2 && (
        <section id="vote-wave">
          <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">Vote Share Wave</h2>
          <WaveTimeline waveTimeline={data.waveTimeline} />
        </section>
      )}

      {/* ④b Contest Intensity */}
      <ContestIntensityCard constituencies={data.constituencies} sectionId="contest-intensity" />

      {/* ⑤ Nail-biters vs Landslides scatter */}
      {(!former || data.summary.turnoutSeats > 0) && (
        <section id="nail-biters">
          <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">
            Nail-biters vs Landslides
          </h2>
          <MarginScatterPlot
            constituencies={
              former
                ? data.constituencies.filter((c) => c.turnoutPct !== null)
                : data.constituencies
            }
            year={data.year}
            stateSlug={stateSlug}
          />
        </section>
      )}

      {/* ⑥ Plurality Winners */}
      <PluralityWinnersCard
        constituencies={data.constituencies}
        stateSlug={stateSlug}
        sectionId="plurality-winners"
      />

      {/* ⑦ Constituency Leaderboards */}
      <section id="leaderboards">
        <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4"></h2>
        <ConstituencyLeaderboard constituencies={data.constituencies} stateSlug={stateSlug} />
      </section>

      {/* ⑦b Runner-Up Party Analysis */}
      <RunnerUpCard
        constituencies={data.constituencies}
        stateSlug={stateSlug}
        sectionId="runner-up"
      />

      {/* ⑦c Closest Margin by Party */}
      <ClosestMarginByPartyCard
        constituencies={data.constituencies}
        stateSlug={stateSlug}
        sectionId="closest-margin-by-party"
      />

      {/* ⑦d Security Deposit Forfeitures */}
      {data.lostDeposits && data.lostDeposits.length > 0 && (
        <section id="deposits">
          <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">
            Security Deposit Forfeitures
          </h2>
          <LostDepositsCard data={data} stateSlug={stateSlug} />
        </section>
      )}

      {/* ⑦e Second Place Finishes */}
      {data.secondPlaces && data.secondPlaces.length > 0 && (
        <section id="second-place">
          <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">
            2nd Place Finishes
          </h2>
          <SecondPlaceCard data={data} stateSlug={stateSlug} />
        </section>
      )}

      {/* ⑦d Third Place Finishes */}
      {data.thirdPlaces && data.thirdPlaces.length > 0 && (
        <section id="third-place">
          <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">
            3rd Place Finishes
          </h2>
          <ThirdPlaceCard data={data} stateSlug={stateSlug} />
        </section>
      )}

      {/* ⑨ District Dominance Scorecard */}
      {!former && (
        <DistrictDominanceCard
          constituencies={data.constituencies}
          stateSlug={stateSlug}
          sectionId="district-dominance"
        />
      )}

      {/* ⑩ Gender Electorate Profile (bottom) */}
      {data.districtGenderProfiles && data.districtGenderProfiles.length > 0 && (
        <section id="gender-profile">
          <h2 className="text-lg font-bold border-l-4 border-red-600 pl-3 mb-4">
            Gender Electorate Profile
          </h2>
          <GenderDistrictChart profiles={data.districtGenderProfiles} />
        </section>
      )}

      {/* Footnotes */}
      <footer className="border-t border-border pt-4 mt-2">
        <ul className="space-y-1 text-[11px] text-muted-foreground">
          <li>
            <span className="font-semibold text-foreground">pp (percentage points)</span> — the
            direct arithmetic difference between two vote-share percentages. E.g. a party rising
            from 32% → 35% gained <span className="font-semibold">+3 pp</span>, not a 3% increase.
            It measures absolute share change, not relative growth.
          </li>
          {data.prevYear && (
            <li>
              <span className="font-semibold text-foreground">Comparison year:</span> All ± figures
              compare {data.year} results against {data.prevYear} election data.
            </li>
          )}
          <li>
            <span className="font-semibold text-foreground">Vote share</span> = party&apos;s total
            votes ÷ total valid votes polled (not registered electors).
          </li>
        </ul>
      </footer>
    </div>
  )
}
