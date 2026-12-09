import * as React from 'react'
import { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'

import { getStateBySlug } from '@/config/states'
import { ElectionResultsMap } from '@/components/ElectionResultsMap'
import { buildLiveResultsDataset, type LiveResultDoc } from '@/lib/liveResults'
import { getServerSideURL } from '@/utilities/getURL'

// Full-screen TV page — always fresh (no ISR cache)
export const revalidate = 0

interface Props {
  params: Promise<{ stateSlug: string }>
}

/**
 * Newest year with live-result rows for the state. With `withResults`, only years where
 * counting has started (rows past 'pending') count, so pre-created rows for a future
 * election are ignored. The page renders that year and the metadata names the same year.
 */
// Memoized per request with primitive args, so metadata and page share one answer
const getResultsYear = cache(async function getResultsYear(
  stateCode: string,
  withResults: boolean,
): Promise<number | null> {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'live-election-results',
    where: {
      and: [
        { stateCode: { equals: stateCode } },
        ...(withResults ? [{ status: { not_equals: 'pending' } }] : []),
      ],
    },
    sort: '-year',
    limit: 1,
    pagination: false,
    depth: 0,
    select: { year: true },
  })
  return (docs[0] as { year?: number } | undefined)?.year ?? null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stateSlug } = await params
  const stateConfig = getStateBySlug(stateSlug)
  if (!stateConfig) return { title: 'Not Found', robots: { index: false, follow: false, nocache: true } }

  const baseUrl = getServerSideURL()
  const canonicalUrl = `${baseUrl}/${stateSlug}/election-results`
  const ogImageUrl = `${baseUrl}/api/og/state/${stateSlug}`
  const year = await getResultsYear(stateConfig.code, true)
  const yearLabel = year ? ` ${year}` : ''
  const title = `${stateConfig.name} Election Results${yearLabel}: Seat Map & Party Tally`
  const description = `${stateConfig.name} assembly election results${yearLabel}: interactive map with seat counts, party tallies and constituency-level results.`

  return {
    title,
    description,
    keywords: [
      `${stateConfig.name} election results${yearLabel}`,
      `${stateConfig.name} election count`,
      'assembly results map',
      `${stateConfig.name} election${yearLabel}`,
      'seat tally live',
      `${stateConfig.name} election seat count`,
    ],
    alternates: { canonical: canonicalUrl },
    // No results loaded for this state yet: the map would be empty
    ...(year ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: `${stateConfig.name}${yearLabel} Election Results`,
      description: `Interactive live results map for the ${stateConfig.name} assembly elections.`,
      type: 'website',
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${stateConfig.name}${yearLabel} Election Results`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${stateConfig.name}${yearLabel} Election Results`,
      description,
      images: [ogImageUrl],
    },
  }
}

export default async function ElectionResultsPage({ params }: Props) {
  const { stateSlug } = await params
  const stateConfig = getStateBySlug(stateSlug)

  if (!stateConfig) {
    notFound()
  }

  const year =
    (await getResultsYear(stateConfig.code, true)) ??
    (await getResultsYear(stateConfig.code, false)) ??
    2026
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'live-election-results',
    where: {
      stateCode: { equals: stateConfig.code },
      year: { equals: year },
    },
    limit: 1000, // UP has 403 seats; one row per seat
    pagination: false,
    depth: 0,
  })

  const data = buildLiveResultsDataset(docs as unknown as LiveResultDoc[], stateConfig, year)

  return (
    <div className="relative h-screen overflow-hidden">
      <ElectionResultsMap data={data} geoJsonUrl={stateConfig.mapGeoJson} />
    </div>
  )
}
