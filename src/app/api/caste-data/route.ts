import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { DATA_REVALIDATE_SECONDS, PUBLIC_CACHE_HEADERS } from '@/utilities/apiCache'

type CasteDataResult = { status: number; body: unknown }

async function buildCasteData(
    stateCode: string,
    all: boolean,
    assemblyId: string | null,
    districtName: string | null,
): Promise<CasteDataResult> {
    const payload = await getPayload({ config })

    // Fetch all caste data
    if (all) {
        const casteData = await payload.find({
            collection: 'caste-census',
            where: { stateCode: { equals: stateCode } },
            limit: 500,
            sort: 'assemblyName',
            depth: 0,
        })

        return {
            status: 200,
            body: {
                assemblies: casteData.docs,
                total: casteData.totalDocs,
            },
        }
    }

    if (assemblyId) {
        // Get caste data for a single assembly
        const casteData = await payload.find({
            collection: 'caste-census',
            where: { assemblyId: { equals: assemblyId }, stateCode: { equals: stateCode } },
            limit: 1,
            pagination: false,
            depth: 0,
        })

        if (casteData.docs.length === 0) {
            return { status: 404, body: { error: 'Assembly not found' } }
        }

        return { status: 200, body: casteData.docs[0] }
    }

    if (districtName) {
        // Get assemblies in this district first
        const assemblies = await payload.find({
            collection: 'assemblies',
            where: { districtName: { contains: districtName }, stateCode: { equals: stateCode } },
            limit: 100,
            pagination: false,
            depth: 0,
            select: { assemblyId: true },
        })

        const assemblyIds = assemblies.docs.map((a: { assemblyId: string }) => a.assemblyId)

        // Get caste data for all assemblies in district
        const casteData = await payload.find({
            collection: 'caste-census',
            where: { assemblyId: { in: assemblyIds } },
            limit: 100,
            pagination: false,
            depth: 0,
        })

        return {
            status: 200,
            body: {
                districtName,
                assemblies: casteData.docs,
            },
        }
    }

    return {
        status: 400,
        body: { error: 'Either assemblyId, districtName, or all=true required' },
    }
}

const getCasteData = unstable_cache(buildCasteData, ['caste-data-v2'], {
    tags: ['caste-census', 'assemblies'],
    revalidate: DATA_REVALIDATE_SECONDS,
})

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const assemblyId = searchParams.get('assemblyId')
    const districtName = searchParams.get('districtName')
    const all = searchParams.get('all') === 'true'
    const stateCode = searchParams.get('stateCode') || 'TN' // Default to TN

    try {
        const { status, body } = await getCasteData(stateCode, all, assemblyId, districtName)
        return NextResponse.json(body, {
            status,
            headers: status === 200 ? PUBLIC_CACHE_HEADERS : undefined,
        })
    } catch (error) {
        console.error('Error fetching caste data:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
