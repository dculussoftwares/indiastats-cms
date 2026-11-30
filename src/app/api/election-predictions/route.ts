import { NextRequest, NextResponse } from 'next/server'
import { unstable_cache } from 'next/cache'

import { getElectionPredictionsData } from '@/lib/electionPredictions'
import { DATA_REVALIDATE_SECONDS, PUBLIC_CACHE_HEADERS } from '@/utilities/apiCache'

const getCachedPredictions = unstable_cache(
  (stateCode: string, predictorId: string | null, electionYear: number | null) =>
    getElectionPredictionsData({
      stateCode,
      predictorId,
      electionYear: electionYear ?? undefined,
    }),
  ['election-predictions'],
  { tags: ['election-predictions'], revalidate: DATA_REVALIDATE_SECONDS },
)

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const stateCode = searchParams.get('stateCode') || ''
    const predictorId = searchParams.get('predictorId')
    const electionYearParam = searchParams.get('electionYear')
    const electionYear = electionYearParam ? Number(electionYearParam) : NaN

    const data = await getCachedPredictions(
      stateCode,
      predictorId,
      Number.isFinite(electionYear) ? electionYear : null,
    )

    return NextResponse.json(data, { headers: PUBLIC_CACHE_HEADERS })
  } catch (error) {
    console.error('Error fetching election predictions:', error)
    return NextResponse.json({ error: 'Failed to fetch election predictions' }, { status: 500 })
  }
}
