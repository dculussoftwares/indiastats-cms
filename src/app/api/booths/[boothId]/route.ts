import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { DATA_REVALIDATE_SECONDS, PUBLIC_CACHE_HEADERS } from '@/utilities/apiCache'

interface RouteParams {
    params: Promise<{
        boothId: string
    }>
}

async function buildBooth(boothId: string) {
    const payload = await getPayload({ config })

    // Find booth by boothId
    const boothRecords = await payload.find({
        collection: 'booths',
        where: {
            boothId: { equals: boothId },
        },
        limit: 1,
        pagination: false,
        depth: 0,
    })

    if (boothRecords.docs.length === 0) {
        return null
    }

    const doc = boothRecords.docs[0]

    // Get assembly info for context
    const assemblyRecords = await payload.find({
        collection: 'assemblies',
        where: {
            assemblyId: { equals: doc.assemblyId },
        },
        limit: 1,
        pagination: false,
        depth: 0,
        select: { name: true, voters: true },
    })

    const assembly = assemblyRecords.docs[0]

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const voters = assembly?.voters as any

    return {
        booth: {
            id: doc.id,
            boothId: doc.boothId,
            assemblyId: doc.assemblyId,
            districtId: doc.districtId,
            wardAddress: doc.wardAddress || '',
            streetName: doc.streetName || '',
            pdfLink: doc.pdfLink || '',
        },
        assemblyName: assembly?.name || '',
        isReservedAc: voters?.isReservedAc || false,
    }
}

const getBooth = unstable_cache(buildBooth, ['booth'], {
    tags: ['booths', 'assemblies'],
    revalidate: DATA_REVALIDATE_SECONDS,
})

export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const { boothId } = await params

        const data = await getBooth(boothId)

        if (!data) {
            return NextResponse.json(
                { error: 'Booth not found' },
                { status: 404 }
            )
        }

        return NextResponse.json(data, { headers: PUBLIC_CACHE_HEADERS })
    } catch (error) {
        console.error('Error fetching booth:', error)
        return NextResponse.json(
            { error: 'Failed to fetch booth' },
            { status: 500 }
        )
    }
}
