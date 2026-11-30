import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getStateByCode, stateCodeToSlug } from '@/config/states'
import { getEnglishName } from '@/utilities/bilingualName'
import { DATA_REVALIDATE_SECONDS, PUBLIC_CACHE_HEADERS } from '@/utilities/apiCache'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ assemblyId: string }> },
) {
  try {
    const { assemblyId } = await params

    if (!assemblyId || !/^ac\d{3}$/i.test(assemblyId)) {
      return NextResponse.json({ error: 'Invalid assemblyId' }, { status: 400 })
    }

    const data = await getAssemblyInfo(assemblyId.toLowerCase())
    if (!data) {
      return NextResponse.json({ error: 'Assembly not found' }, { status: 404 })
    }

    return NextResponse.json(data, { headers: PUBLIC_CACHE_HEADERS })
  } catch (error) {
    console.error('[assembly-info] Unhandled error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function buildAssemblyInfo(assemblyId: string) {
  const payload = await getPayload({ config })

  const assemblyResult = await payload.find({
    collection: 'assemblies',
    where: { assemblyId: { equals: assemblyId } },
    limit: 1,
    pagination: false,
    depth: 0,
    select: {
      assemblyId: true,
      name: true,
      districtName: true,
      districtId: true,
      stateCode: true,
      slug: true,
      voters: true,
    },
  })

  const assembly = assemblyResult.docs[0] as any
  if (!assembly) {
    return null
  }

  // Last election winner (most recent year, highest votes)
  const historyResult = await payload.find({
    collection: 'election-history',
    where: { assemblyId: { equals: assemblyId } },
    sort: ['-electionYear', '-candidateVotes'],
    limit: 20,
    pagination: false,
    depth: 0,
    select: { electionYear: true, candidateName: true, candidateParty: true, candidateVotes: true },
  })

  let lastWinner: string | null = null
  let lastWinnerParty: string | null = null
  let lastYear: number | null = null

  if (historyResult.docs.length > 0) {
    const sorted = [...historyResult.docs].sort((a: any, b: any) => {
      if (b.electionYear !== a.electionYear) return b.electionYear - a.electionYear
      return (b.candidateVotes || 0) - (a.candidateVotes || 0)
    })
    const top = sorted[0] as any
    lastYear = top.electionYear
    lastWinner = top.candidateName || null
    lastWinnerParty = top.candidateParty || null
  }

  const name = getEnglishName(assembly.name)
  const districtName = getEnglishName(assembly.districtName)
  const districtId: string = assembly.districtId || 'dt7'
  const stateSlug =
    getStateByCode(assembly.stateCode || '')?.slug ?? stateCodeToSlug(assembly.stateCode || '')

  // Look up the district slug so pageUrl uses the correct slug-based format
  const districtResult = await payload.find({
    collection: 'districts',
    where: { districtId: { equals: districtId } },
    limit: 1,
    depth: 0,
    select: { slug: true },
  })
  const districtSlug: string = (districtResult.docs[0] as any)?.slug || districtId
  const assemblySlug: string = assembly.slug || assembly.assemblyId

  return {
    assemblyId: assembly.assemblyId,
    name,
    districtName,
    districtId,
    isReserved: assembly.voters?.isReservedAc || false,
    totalVoters: Number(assembly.voters?.total) || 0,
    lastElection: lastYear ? { year: lastYear, winner: lastWinner, party: lastWinnerParty } : null,
    pageUrl: `/${stateSlug}/assembly/${districtSlug}/${assemblySlug}`,
  }
}

const getAssemblyInfo = unstable_cache(buildAssemblyInfo, ['assembly-info'], {
  tags: ['assemblies', 'districts', 'election-history'],
  revalidate: DATA_REVALIDATE_SECONDS,
})
