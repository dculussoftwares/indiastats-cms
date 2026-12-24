import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getStateByCode, stateCodeToSlug } from '@/config/states'
import { getEnglishName } from '@/utilities/bilingualName'
import { DATA_REVALIDATE_SECONDS, PUBLIC_CACHE_HEADERS } from '@/utilities/apiCache'
import { parseVoters } from '@/utilities/assemblyVoters'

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

  const assembly = assemblyResult.docs[0]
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

  // Sorted by year then votes, so the first record is the latest winner
  const top = historyResult.docs[0]
  const lastYear = top?.electionYear ?? null
  const lastWinner = top?.candidateName || null
  const lastWinnerParty = top?.candidateParty || null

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
  const districtSlug: string = districtResult.docs[0]?.slug || districtId
  const assemblySlug: string = assembly.slug || assembly.assemblyId
  const voters = parseVoters(assembly.voters)

  return {
    assemblyId: assembly.assemblyId,
    name,
    districtName,
    districtId,
    isReserved: voters.isReservedAc,
    totalVoters: voters.total,
    lastElection: lastYear ? { year: lastYear, winner: lastWinner, party: lastWinnerParty } : null,
    pageUrl: `/${stateSlug}/assembly/${districtSlug}/${assemblySlug}`,
  }
}

const getAssemblyInfo = unstable_cache(buildAssemblyInfo, ['assembly-info-v2'], {
  tags: ['assemblies', 'districts', 'election-history'],
  revalidate: DATA_REVALIDATE_SECONDS,
})
