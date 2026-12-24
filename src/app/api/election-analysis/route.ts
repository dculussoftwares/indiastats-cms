import { NextRequest, NextResponse } from 'next/server'
import { unstable_cache } from 'next/cache'
import { computeElectionAnalysis } from '@/lib/electionAnalysis'
import { DATA_REVALIDATE_SECONDS, PUBLIC_CACHE_HEADERS } from '@/utilities/apiCache'

// Re-export types so existing imports from this path continue to work
export type {
  ElectionAnalysisResponse,
  PartyVoteShare,
  SeatFlip,
  ConstituencyResult,
  WaveDataPoint,
  DistrictGenderProfile,
} from '@/lib/electionAnalysis'

const getElectionAnalysis = unstable_cache(computeElectionAnalysis, ['election-analysis-v2'], {
  tags: ['election-history', 'assemblies', 'districts'],
  revalidate: DATA_REVALIDATE_SECONDS,
})

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams
  const year = parseInt(sp.get('year') ?? '2026', 10)
  const stateCode = sp.get('stateCode') ?? ''

  if (!Number.isFinite(year)) {
    return NextResponse.json({ error: 'Invalid year parameter' }, { status: 400 })
  }

  try {
    const data = await getElectionAnalysis(year, stateCode)
    return NextResponse.json(data, { headers: PUBLIC_CACHE_HEADERS })
  } catch (err) {
    console.error('[election-analysis] route error:', err)
    return NextResponse.json({ error: 'Failed to compute analysis' }, { status: 500 })
  }
}
