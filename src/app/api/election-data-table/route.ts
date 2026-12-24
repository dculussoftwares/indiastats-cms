import { NextRequest, NextResponse } from 'next/server'
import { knownCount, seatElectors, turnoutUsable } from '@/lib/turnout'
import { isNota } from '@/components/VoteTransferChart/layout'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { DATA_REVALIDATE_SECONDS, PUBLIC_CACHE_HEADERS } from '@/utilities/apiCache'
import { parseVoters } from '@/utilities/assemblyVoters'

export interface CandidateData {
    name: string
    party: string
    votes: number
    rank: number
}

export interface AssemblyElectionData {
    acName: string
    acNo: number | null
    assemblyId: string
    assemblySlug: string
    districtId: string
    districtSlug: string
    districtName: string
    electionYear: number
    totalElectors: number | null
    totalVotes: number | null
    pollPercent: number | null
    candidates: CandidateData[]
    margin: number | null
    marginPercent: number | null
}

const MAX_CANDIDATES_PER_ROW = 3

export interface ElectionDataTableResponse {
    data: AssemblyElectionData[]
    filters: {
        districts: string[]
        years: number[]
        parties: string[]
    }
    totalRecords: number
}

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams
        const yearParam = searchParams.get('year')
        const districtParam = searchParams.get('district')
        const partyParam = searchParams.get('party')
        const assemblyIdParam = searchParams.get('assemblyId')
        // Excel export needs every candidate; the table itself only renders the top 3
        const full = searchParams.get('full') === 'true'
        const stateCode = searchParams.get('stateCode') || ''

        // Lightweight mode for the year dropdown — avoids sending every row just to list years
        if (searchParams.get('yearsOnly') === 'true') {
            const years = await getElectionYears(stateCode)
            return NextResponse.json({ years }, { headers: PUBLIC_CACHE_HEADERS })
        }

        let year: number | null = null
        if (yearParam) {
            year = parseInt(yearParam, 10)
            if (!Number.isFinite(year) || year < 1950 || year > 2100) {
                return NextResponse.json({ error: 'Invalid year parameter' }, { status: 400 })
            }
        }

        const response = await getElectionDataTable(
            stateCode,
            year,
            districtParam,
            partyParam,
            assemblyIdParam,
            full ? null : MAX_CANDIDATES_PER_ROW,
        )

        return NextResponse.json(response, { headers: PUBLIC_CACHE_HEADERS })
    } catch (error) {
        console.error('Error fetching election data table:', error)
        return NextResponse.json(
            { error: 'Failed to fetch election data' },
            { status: 500 }
        )
    }
}

async function buildElectionDataTable(
    stateCode: string,
    year: number | null,
    districtParam: string | null,
    partyParam: string | null,
    assemblyIdParam: string | null,
    maxCandidates: number | null,
): Promise<ElectionDataTableResponse> {
    const payload = await getPayload({ config })

    // Build where clause for election history
    const whereClause: Where = {
        stateCode: { equals: stateCode },
    }

    if (year !== null) {
        whereClause.electionYear = { equals: year }
    }

    if (assemblyIdParam) {
        whereClause.assemblyId = { equals: assemblyIdParam }
    }

    // Fetch assemblies for district mapping (scope to district if provided)
    const assembliesWhere: Where = { stateCode: { equals: stateCode } }
    if (districtParam) {
        assembliesWhere.districtName = { equals: districtParam }
    }

    const assemblies = await payload.find({
        collection: 'assemblies',
        where: assembliesWhere,
        limit: 500,
        pagination: false,
        depth: 0,
        select: { assemblyId: true, districtName: true, slug: true, voters: true },
    })

    // If district filtered, scope history to only those assemblyIds (unknown district -> no rows)
    if (districtParam) {
        if (assemblies.docs.length === 0) {
            return { data: [], filters: { districts: [], years: [], parties: [] }, totalRecords: 0 }
        }
        const ids = assemblies.docs.map((a) => a.assemblyId)
        whereClause.assemblyId = { in: ids }
    }

    // Fetch all election records
    const electionRecords = await payload.find({
        collection: 'election-history',
        where: whereClause,
        limit: 50000, // Get all records
        pagination: false,
        depth: 0,
        select: {
            assemblyId: true,
            assemblyName: true,
            assemblyNo: true,
            electionYear: true,
            totalVoters: true,
            votesPolled: true,
            candidateName: true,
            candidateParty: true,
            candidateVotes: true,
        },
    })

    // Fetch all districts to create districtName -> districtId lookup
    const districts = await payload.find({
        collection: 'districts',
        // TN + UP together exceed 100; a cut-off list made URLs fall back to district IDs
        limit: 1000,
        pagination: false,
        depth: 0,
        select: { districtName: true, districtId: true, slug: true },
    })

    // Create districtName -> { districtId, districtSlug } lookup map
    const districtNameToDataMap: Record<string, { districtId: string; districtSlug: string }> = {}
    districts.docs.forEach((district) => {
        if (district.districtName && district.districtId) {
            districtNameToDataMap[district.districtName] = {
                districtId: district.districtId,
                districtSlug: district.slug || district.districtId,
            }
        }
    })

    // Create assembly lookup map: assemblyId -> { districtId, districtSlug, districtName, assemblySlug, voters }
    const assemblyMap: Record<string, { districtId: string; districtSlug: string; districtName: string; assemblySlug: string; totalElectors: number | null }> = {}
    assemblies.docs.forEach((assembly) => {
        const totalElectors = parseVoters(assembly.voters).total || null
        const districtName = assembly.districtName || ''
        const districtData = districtNameToDataMap[districtName] || { districtId: '', districtSlug: '' }
        assemblyMap[assembly.assemblyId] = {
            // Look up districtId and districtSlug from districtName
            districtId: districtData.districtId,
            districtSlug: districtData.districtSlug,
            districtName,
            assemblySlug: assembly.slug || assembly.assemblyId,
            totalElectors,
        }
    })

    // Group records by assemblyId + electionYear
    const groupedRecords: Record<string, typeof electionRecords.docs> = {}
    electionRecords.docs.forEach((record) => {
        const key = `${record.assemblyId}_${record.electionYear}`
        if (!groupedRecords[key]) {
            groupedRecords[key] = []
        }
        groupedRecords[key].push(record)
    })

    // Process grouped records to create assembly election data
    const allData: AssemblyElectionData[] = []
    const allParties = new Set<string>()
    const allDistricts = new Set<string>()
    const allYears = new Set<number>()

    Object.entries(groupedRecords).forEach(([key, records]) => {
        if (records.length === 0) return

        const firstRecord = records[0]
        const assemblyId = firstRecord.assemblyId
        const electionYear = firstRecord.electionYear
        const assemblyInfo = assemblyMap[assemblyId]
        const districtId = assemblyInfo?.districtId || ''
        const districtSlug = assemblyInfo?.districtSlug || districtId
        const districtName = assemblyInfo?.districtName || 'Unknown'
        const assemblySlug = assemblyInfo?.assemblySlug || assemblyId

        // Sort candidates by votes (descending)
        const sortedRecords = [...records].sort((a, b) => (b.candidateVotes || 0) - (a.candidateVotes || 0))

        // Get total electors and votes polled
        const totalElectors = seatElectors({
            recorded: firstRecord.totalVoters,
            current: assemblyInfo?.totalElectors,
            year: electionYear,
            stateCode: stateCode || 'TN',
        })
        const totalVotes = knownCount(firstRecord.votesPolled)
        // base for the margin percentage: votes polled, or the votes counted when that is unknown
        const shareBase = totalVotes ?? sortedRecords.reduce((sum, r) => sum + (r.candidateVotes || 0), 0)

        // Calculate poll percent
        let pollPercent: number | null = null
        if (turnoutUsable(totalElectors, totalVotes)) {
            pollPercent = Math.round((totalVotes! / totalElectors!) * 1000) / 10
        }

        // Create candidates array with rank
        // NOTA is listed after every real candidate, so it can never take a place or set the margin
        const contestants = sortedRecords.filter((r) => !isNota(r.candidateParty ?? ''))
        const listed = [...contestants, ...sortedRecords.filter((r) => isNota(r.candidateParty ?? ''))]
        const candidates: CandidateData[] = listed.map((record, index) => {
            const party = record.candidateParty || 'IND'
            allParties.add(party)
            return {
                name: record.candidateName || 'Unknown',
                party,
                votes: record.candidateVotes || 0,
                rank: index + 1,
            }
        })

        // Apply party filter (filter by winner's party)
        if (partyParam && candidates.length > 0 && candidates[0].party !== partyParam) {
            return
        }

        // Calculate margin (winner - runner-up)
        let margin: number | null = null
        let marginPercent: number | null = null
        if (contestants.length >= 2) {
            margin = candidates[0].votes - candidates[1].votes
            if (shareBase > 0) {
                marginPercent = Math.round((margin / shareBase) * 1000) / 10
            }
        }

        allDistricts.add(districtName)
        allYears.add(electionYear)

        allData.push({
            acName: firstRecord.assemblyName || assemblyId,
            acNo: firstRecord.assemblyNo || null,
            assemblyId,
            assemblySlug,
            districtId,
            districtSlug,
            districtName,
            electionYear,
            totalElectors,
            totalVotes,
            pollPercent,
            // Trimming keeps the table response under the 2MB data-cache limit
            candidates: maxCandidates === null ? candidates : candidates.slice(0, maxCandidates),
            margin,
            marginPercent,
        })
    })

    // Sort by acNo, then by year
    allData.sort((a, b) => {
        if (a.electionYear !== b.electionYear) {
            return b.electionYear - a.electionYear // Most recent first
        }
        return (a.acNo || 0) - (b.acNo || 0)
    })

    const response: ElectionDataTableResponse = {
        data: allData,
        filters: {
            districts: Array.from(allDistricts).sort(),
            years: Array.from(allYears).sort((a, b) => b - a),
            parties: Array.from(allParties).sort(),
        },
        totalRecords: allData.length,
    }

    return response
}

async function buildElectionYears(stateCode: string): Promise<number[]> {
    const payload = await getPayload({ config })
    const records = await payload.find({
        collection: 'election-history',
        where: { stateCode: { equals: stateCode } },
        limit: 50000,
        pagination: false,
        depth: 0,
        select: { electionYear: true },
    })
    return Array.from(new Set(records.docs.map((r) => r.electionYear))).sort((a, b) => b - a)
}

const getElectionYears = unstable_cache(buildElectionYears, ['election-data-years-v2'], {
    tags: ['election-history'],
    revalidate: DATA_REVALIDATE_SECONDS,
})

const getElectionDataTable = unstable_cache(buildElectionDataTable, ['election-data-table-v2'], {
    tags: ['election-history', 'assemblies', 'districts'],
    revalidate: DATA_REVALIDATE_SECONDS,
})
