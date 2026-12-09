import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BoothPageClient from './BoothPageClient'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { getStateBySlug } from '@/config/states'
import { getServerSideURL } from '@/utilities/getURL'
import { clampDescription } from '@/utilities/seoMeta'
import {
  cleanName,
  getAssemblyBooth,
  getBoothsAssembly,
  getBoothsDistrictName,
} from '../data'

interface Props {
  params: Promise<{
    districtSlug: string
    assemblySlug: string
    boothId: string
    stateSlug: string
  }>
}

/** First line of a (possibly multi-line, repeated) polling station address. */
function shortAddress(address: string): string {
  return address.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)[0] ?? ''
}

async function loadBooth(stateSlug: string, assemblySlug: string, districtSlug: string, boothId: string) {
  const stateConfig = getStateBySlug(stateSlug)
  if (!stateConfig) return null
  const assembly = await getBoothsAssembly(stateConfig.code, assemblySlug)
  if (!assembly) return null
  const [booth, districtRaw] = await Promise.all([
    getAssemblyBooth(stateConfig.code, assembly.assemblyId, decodeURIComponent(boothId)),
    getBoothsDistrictName(stateConfig.code, districtSlug),
  ])
  if (!booth) return null
  return {
    stateConfig,
    assembly,
    booth,
    assemblyName: cleanName(assembly.name),
    districtName: cleanName(districtRaw || assembly.districtName) || 'District',
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { boothId, assemblySlug, districtSlug, stateSlug } = await params
  const data = await loadBooth(stateSlug, assemblySlug, districtSlug, boothId)
  if (!data) {
    return { title: 'Booth Not Found', robots: { index: false, follow: false, nocache: true } }
  }
  const { booth, assembly, assemblyName, districtName, stateConfig } = data
  const station = shortAddress(booth.wardAddress)

  const baseUrl = getServerSideURL()
  const ogImageUrl = `${baseUrl}/api/og/${assembly.assemblyId}`
  const canonicalUrl = `${baseUrl}/${stateSlug}/assembly/${districtSlug}/${assembly.slug}/booths/${booth.boothId}`

  const title = `Polling Booth ${booth.boothNo}, ${assemblyName}${station ? `: ${station}` : ''}`
  const description = clampDescription(
    `Polling booth ${booth.boothNo} of ${assemblyName} assembly constituency (${districtName}, ${stateConfig.name})` +
      (station ? ` at ${station}` : '') +
      (booth.streetName ? `. Areas covered: ${booth.streetName}` : '') +
      '.',
  )

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${assemblyName} Assembly Profile`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  }
}

export default async function BoothPage({ params }: Props) {
  const { districtSlug, assemblySlug, boothId, stateSlug } = await params
  const data = await loadBooth(stateSlug, assemblySlug, districtSlug, boothId)
  if (!data) {
    notFound()
  }
  const { booth, assembly, assemblyName, districtName, stateConfig } = data
  const assemblyUrl = `/${stateSlug}/assembly/${districtSlug}/${assembly.slug}`

  return (
    <div className="container py-6">
      <Breadcrumbs
        items={[
          { name: stateConfig.name, url: `/${stateSlug}/dashboard` },
          { name: districtName, url: `/${stateSlug}/district/${districtSlug}` },
          { name: assemblyName, url: assemblyUrl },
          { name: 'Booths', url: `${assemblyUrl}/booths` },
          { name: `Booth ${booth.boothNo}`, url: `${assemblyUrl}/booths/${booth.boothId}` },
        ]}
      />
      <BoothPageClient
        booth={booth}
        assemblyName={assemblyName}
        districtName={districtName}
        stateName={stateConfig.name}
        isReservedAc={assembly.voters.isReservedAc}
        assemblyUrl={assemblyUrl}
        districtUrl={`/${stateSlug}/district/${districtSlug}`}
        stateSlug={stateSlug}
      />
    </div>
  )
}
