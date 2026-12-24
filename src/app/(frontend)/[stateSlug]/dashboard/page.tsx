import { getPayload } from 'payload'
import config from '@payload-config'
import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { unstable_cache } from 'next/cache'
import { Map as MapIcon, MapPinned, Locate, UsersRound } from 'lucide-react'
import { StatCard } from '@/components/StatCard'
import { DashboardClient } from './DashboardClient'
import { getStateBySlug } from '@/config/states'
import { getServerSideURL } from '@/utilities/getURL'
import { JsonLd } from '@/components/seo/JsonLd'
import type { BlocConfig } from '@/config/states/types'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stateSlug } = await params
  const state = getStateBySlug(stateSlug)
  if (!state) return { title: 'Not Found', robots: { index: false } }
  const stateName = state.name
  const baseUrl = getServerSideURL()
  const ogImageUrl = `${baseUrl}/api/og/state/${stateSlug}`
  const canonicalUrl = `${baseUrl}/${stateSlug}/dashboard`

  return {
    title: `${stateName} Election Data`,
    description: `Comprehensive ${stateName} election data, assembly constituency analysis, and electoral insights.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${stateName} Election Dashboard - IndiaStats.org`,
      description:
        'Explore state-wide election statistics, district-wise assembly constituencies, and voter data.',
      type: 'website',
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${stateName} Election Data Dashboard`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${stateName} Election Data Dashboard`,
      description: 'Explore state-wide election statistics and voter data on IndiaStats.org.',
      images: [ogImageUrl],
    },
  }
}

interface SnapshotResult {
  year: number
  results: { name: string; seats: number; color: string }[]
}

async function computeElectionSnapshot(
  stateCode: string,
  blocs: BlocConfig[],
  partyColors: Record<string, string>,
): Promise<SnapshotResult | null> {
  const payload = await getPayload({ config })

  // Find most recent year with data
  const latestRecord = await payload.find({
    collection: 'election-history',
    where: { stateCode: { equals: stateCode } },
    sort: '-electionYear',
    limit: 1,
    pagination: false,
  })
  if (!latestRecord.docs.length) return null
  const lastYear = latestRecord.docs[0].electionYear as number

  // Get all results for that year
  const allResults = await payload.find({
    collection: 'election-history',
    where: {
      stateCode: { equals: stateCode },
      electionYear: { equals: lastYear },
    },
    limit: 10000,
    pagination: false,
  })

  // Find winner per assembly (highest votes)
  const winnerByAssembly = new Map<string, { party: string; votes: number }>()
  for (const record of allResults.docs) {
    const assemblyId = record.assemblyId as string
    const votes = Number(record.candidateVotes) || 0
    const current = winnerByAssembly.get(assemblyId)
    if (!current || votes > current.votes) {
      winnerByAssembly.set(assemblyId, { party: record.candidateParty as string, votes })
    }
  }

  // Count seats per party
  const seatsByParty = new Map<string, number>()
  for (const { party } of winnerByAssembly.values()) {
    seatsByParty.set(party, (seatsByParty.get(party) ?? 0) + 1)
  }

  // Roll up into blocs
  const seatsByBloc = new Map<string, { seats: number; color: string }>()
  for (const [party, seats] of seatsByParty) {
    let matched = false
    for (const bloc of blocs) {
      if (bloc.parties.includes(party)) {
        const existing = seatsByBloc.get(bloc.name)
        seatsByBloc.set(bloc.name, {
          seats: (existing?.seats ?? 0) + seats,
          color: bloc.color,
        })
        matched = true
        break
      }
    }
    if (!matched) {
      const existing = seatsByBloc.get('Others')
      seatsByBloc.set('Others', {
        seats: (existing?.seats ?? 0) + seats,
        color: partyColors['IND'] ?? '#888888',
      })
    }
  }

  const results = [...seatsByBloc.entries()]
    .map(([name, { seats, color }]) => ({ name, seats, color }))
    .sort((a, b) => b.seats - a.seats)

  return { year: lastYear, results }
}

async function _getDashboardData(stateCode: string) {
  const payload = await getPayload({ config })

  const stateFilter = { where: { stateCode: { equals: stateCode } } }

  const [assembliesCount, districtsCount, boothsCount, assembliesData, districtsData] =
    await Promise.all([
      payload.count({ collection: 'assemblies', ...stateFilter }),
      payload.count({ collection: 'districts', ...stateFilter }),
      payload.count({ collection: 'booths', ...stateFilter }),
      payload.find({
        collection: 'assemblies',
        limit: 1000,
        ...stateFilter,
      }),
      payload.find({
        collection: 'districts',
        limit: 100,
        ...stateFilter,
      }),
    ])

  // Calculate total voters from assemblies
  let totalVoters = 0
  let officialBooths = 0
  assembliesData.docs.forEach((assembly: any) => {
    if (assembly.voters?.total) {
      totalVoters += Number(assembly.voters.total)
    }
    officialBooths += Number(assembly.noOfBooths) || 0
  })

  // Create maps for lookup
  const districtNameToIdMap: Record<string, string> = {}
  const districtNameToSlugMap: Record<string, string> = {}
  districtsData.docs.forEach((d: any) => {
    districtNameToIdMap[d.districtName] = d.districtId
    districtNameToSlugMap[d.districtName] = d.slug || d.districtId
  })

  // Transform assemblies for search components (include voters for district details)
  // Note: Assemblies collection only has districtName, so we look up districtId from districts
  const assemblies = assembliesData.docs.map((a: any) => ({
    assemblyId: a.assemblyId,
    assemblySlug: a.slug || a.assemblyId,
    districtId: districtNameToIdMap[a.districtName] || '',
    districtSlug:
      districtNameToSlugMap[a.districtName] || districtNameToIdMap[a.districtName] || '',
    districtName: a.districtName,
    name: a.name,
    voters: a.voters
      ? {
          male: Number(a.voters.male) || 0,
          female: Number(a.voters.female) || 0,
          trans: Number(a.voters.trans) || 0,
          total: Number(a.voters.total) || 0,
        }
      : undefined,
  }))

  // Transform districts
  const districts = districtsData.docs.map((d: any) => ({
    districtId: d.districtId,
    districtSlug: d.slug || d.districtId,
    districtName: d.districtName,
  }))

  return {
    stats: {
      totalDistricts: districtsCount.totalDocs,
      totalAssemblies: assembliesCount.totalDocs,
      // states without booth rows fall back to the per-seat polling station counts
      totalBooths: boothsCount.totalDocs || officialBooths,
      totalVoters,
    },
    assemblies,
    districts,
  }
}

const getDashboardData = (stateCode: string) =>
  unstable_cache(() => _getDashboardData(stateCode), [`dashboard-data-v3-${stateCode}`], {
    tags: ['dashboard', 'assemblies', 'districts'],
    revalidate: 86400,
  })()

interface Props {
  params: Promise<{ stateSlug: string }>
}

export default async function DashboardPage({ params }: Props) {
  const { stateSlug } = await params
  const stateConfig = getStateBySlug(stateSlug)

  // Unknown state slugs must 404 — rendering an empty dashboard for any
  // arbitrary slug creates infinite "Soft 404" URLs in Search Console.
  if (!stateConfig) {
    notFound()
  }

  const stateName = stateConfig.name
  const stateCode = stateConfig.code

  const { stats, assemblies, districts } = await getDashboardData(stateCode)

  // Compute election snapshot (cached inline with getDashboardData reuse)
  const snapshot = stateConfig
    ? await unstable_cache(
        () => computeElectionSnapshot(stateCode, stateConfig.blocs, stateConfig.partyColors),
        [`election-snapshot-v2-${stateCode}`],
        { tags: ['election-history', stateCode], revalidate: 86400 },
      )()
    : null

  // Last election year ≤ current year
  const currentYear = new Date().getFullYear()
  const lastElectionYear =
    stateConfig?.electionYears.filter((y) => y <= currentYear).at(-1) ??
    new Date().getFullYear()

  // Server-rendered district index so crawlers can reach every district page
  const assemblyCountByDistrict = new Map<string, number>()
  for (const a of assemblies) {
    assemblyCountByDistrict.set(a.districtName, (assemblyCountByDistrict.get(a.districtName) ?? 0) + 1)
  }
  const browseDistricts = districts
    .filter((d) => d.districtSlug)
    .map((d) => ({
      slug: d.districtSlug,
      name: (d.districtName?.split(' / ')[1] || d.districtName || '').trim(),
      assemblyCount: assemblyCountByDistrict.get(d.districtName) ?? 0,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'))

  return (
    <div className="container py-8">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${stateName} Election Data — IndiaStats.org`,
        description: `${stats.totalAssemblies} assembly constituencies, ${stats.totalDistricts} districts${stats.totalBooths ? `, ${stats.totalBooths.toLocaleString()} polling booths` : ''}. Complete ${stateName} election statistics.`,
        url: `${getServerSideURL()}/${stateSlug}/dashboard`,
        about: {
          '@type': 'AdministrativeArea',
          name: stateName,
          containedInPlace: { '@type': 'Country', name: 'India' },
        },
        isPartOf: {
          '@type': 'WebSite',
          name: 'IndiaStats.org',
          url: 'https://indiastats.org',
        },
      }} />
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">{stateName} Election Data</h1>
        <p className="text-muted-foreground">
          {stats.totalAssemblies} assembly constituencies · {stats.totalDistricts} districts
          {stats.totalBooths > 0 && ` · ${stats.totalBooths.toLocaleString()} polling booths`}
        </p>
      </div>

      {/* Statistics Section */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Statistics</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Districts"
            value={stats.totalDistricts}
            icon={<MapIcon className="h-4 w-4" />}
            description={`${stats.totalDistricts} districts`}
          />
          <StatCard
            title="Assemblies"
            value={stats.totalAssemblies}
            icon={<MapPinned className="h-4 w-4" />}
            description={`${stats.totalAssemblies} assembly constituencies`}
          />
          {stats.totalBooths > 0 && (
            <StatCard
              title="Booths"
              value={stats.totalBooths}
              icon={<Locate className="h-4 w-4" />}
              description={`${stats.totalBooths.toLocaleString()} polling booths`}
            />
          )}
          <StatCard
            title="Voters"
            value={stats.totalVoters}
            icon={<UsersRound className="h-4 w-4" />}
            description={`${stats.totalVoters.toLocaleString()} registered voters`}
          />
        </div>
      </section>

      {/* Blocs + Snapshot + Explore + Search — Client Component */}
      <DashboardClient
        assemblies={assemblies}
        districts={districts}
        stateSlug={stateSlug}
        blocs={stateConfig?.blocs ?? []}
        partyColors={stateConfig?.partyColors ?? {}}
        snapshot={snapshot}
        lastElectionYear={lastElectionYear}
      />

      {browseDistricts.length > 0 && (
        <section className="mt-10" aria-labelledby="browse-districts-heading">
          <h2
            id="browse-districts-heading"
            className="mb-4 border-l-4 border-red-600 pl-3 text-xl font-bold"
          >
            Browse districts
          </h2>
          <ul className="grid grid-cols-1 gap-x-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {browseDistricts.map((d) => (
              <li key={d.slug} className="border-b border-border">
                <Link
                  href={`/${stateSlug}/district/${d.slug}`}
                  className="flex items-baseline justify-between gap-3 py-2 text-sm hover:text-red-600"
                >
                  <span className="font-medium">{d.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {d.assemblyCount} {d.assemblyCount === 1 ? 'seat' : 'seats'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
