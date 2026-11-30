import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { DATA_REVALIDATE_SECONDS, PUBLIC_CACHE_HEADERS } from '@/utilities/apiCache'

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams
        const yearParam = searchParams.get('year')
        const stateCode = searchParams.get('stateCode') || 'TN' // Default to TN

        let year: number | null = null
        if (yearParam) {
            year = parseInt(yearParam, 10)
            if (!Number.isFinite(year) || year < 1950 || year > 2100) {
                return NextResponse.json({ error: 'Invalid year parameter' }, { status: 400 })
            }
        }

        const alliances = await getAlliances(stateCode, year)

        return NextResponse.json({
            alliances,
            total: alliances.length,
        }, {
            headers: PUBLIC_CACHE_HEADERS,
        })
    } catch (error) {
        console.error('Error fetching alliances:', error)
        return NextResponse.json(
            { error: 'Failed to fetch alliances' },
            { status: 500 }
        )
    }
}

async function buildAlliances(stateCode: string, year: number | null) {
    const payload = await getPayload({ config })

    // Build where clause with stateCode filter
    const whereClause: Record<string, { equals: string | number }> = {
        stateCode: { equals: stateCode }
    }
    if (year !== null) {
        whereClause.electionYear = { equals: year }
    }

    const allianceRecords = await payload.find({
        collection: 'alliances',
        where: whereClause,
        limit: 1000,
        pagination: false,
        depth: 0,
    })

    return allianceRecords.docs.map((doc: any) => ({
        electionYear: doc.electionYear,
        allianceName: doc.allianceName,
        parties: doc.parties || [],
        color: doc.color || '#6b7280',
    }))
}

const getAlliances = unstable_cache(buildAlliances, ['alliances'], {
    tags: ['alliances'],
    revalidate: DATA_REVALIDATE_SECONDS,
})
