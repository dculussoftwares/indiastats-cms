import { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BoothsPageClient from './BoothsPageClient'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { getStateBySlug, stateCodeToSlug } from '@/config/states'
import { getServerSideURL } from '@/utilities/getURL'
import { clampDescription } from '@/utilities/seoMeta'
import {
  cleanName,
  formatCount,
  getAssemblyBooths,
  getBoothsAssembly,
  getBoothsDistrictName,
  votersPhrase,
} from './data'

// Revalidate every 24 hours (ISR)
export const revalidate = 86400

// Pre-generate all booth pages at build time to avoid cold-start 5xx
export async function generateStaticParams() {
  const payload = await getPayload({ config })

  const assemblies = await payload.find({
    collection: 'assemblies',
    limit: 1000,
    select: { slug: true, districtId: true, stateCode: true },
  })

  const districts = await payload.find({
    collection: 'districts',
    limit: 200,
    select: { districtId: true, slug: true },
  })

  const districtIdToSlug = new Map<string, string>()
  districts.docs.forEach((d: any) => {
    if (d.districtId && d.slug) {
      districtIdToSlug.set(d.districtId, d.slug)
    }
  })

  return assemblies.docs
    .filter((assembly: any) => assembly.slug && assembly.districtId && assembly.stateCode)
    .map((assembly: any) => ({
      stateSlug: stateCodeToSlug(assembly.stateCode),
      districtSlug: districtIdToSlug.get(assembly.districtId) || assembly.districtId,
      assemblySlug: assembly.slug,
    }))
}

interface Props {
  params: Promise<{
    districtSlug: string
    assemblySlug: string
    stateSlug: string
  }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { assemblySlug, districtSlug, stateSlug } = await params
  const stateConfig = getStateBySlug(stateSlug)
  if (!stateConfig) {
    return { title: 'Booths Not Found', robots: { index: false, follow: false, nocache: true } }
  }
  const assembly = await getBoothsAssembly(stateConfig.code, assemblySlug)
  if (!assembly) {
    return { title: 'Booths Not Found', robots: { index: false, follow: false, nocache: true } }
  }

  const [booths, districtRaw] = await Promise.all([
    getAssemblyBooths(stateConfig.code, assembly.assemblyId),
    getBoothsDistrictName(stateConfig.code, districtSlug),
  ])
  const name = cleanName(assembly.name)
  const districtName = cleanName(districtRaw || assembly.districtName)
  const stateName = stateConfig.name
  const boothCount = booths.length
  const voters = assembly.voters

  const baseUrl = getServerSideURL()
  const ogImageUrl = `${baseUrl}/api/og/${assembly.assemblyId}`
  const canonicalUrl = `${baseUrl}/${stateSlug}/assembly/${districtSlug}/${assembly.slug}/booths`

  const titleParts = [
    boothCount ? `${formatCount(boothCount)} booths` : '',
    voters.total ? `${formatCount(voters.total)} voters` : '',
  ].filter(Boolean)
  const title = titleParts.length
    ? `${name} Polling Booths: ${titleParts.join(', ')}`
    : `${name} Polling Booths, ${stateName}`

  const place = [districtName, stateName].filter(Boolean).join(', ')
  const description = clampDescription(
    boothCount
      ? `All ${formatCount(boothCount)} polling booths of ${name} assembly constituency (${place})${voters.total ? `, which has ${formatCount(voters.total)} voters` : ''}: booth numbers, polling stations${booths.some((b) => b.streetName) ? ' and areas covered' : ''}.`
      : `Polling booths of ${name} assembly constituency (${place}).${voters.total ? ` ${formatCount(voters.total)} registered voters.` : ''}`,
  )

  return {
    title,
    description,
    // Without booth rows the page has no content of its own: keep it out of the index.
    ...(boothCount === 0 ? { robots: { index: false, follow: true } } : {}),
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
          alt: `${name} Assembly Profile`,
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

export default async function BoothsPage({ params }: Props) {
  const { districtSlug, assemblySlug, stateSlug } = await params
  const stateConfig = getStateBySlug(stateSlug)
  if (!stateConfig) {
    notFound()
  }

  const assembly = await getBoothsAssembly(stateConfig.code, assemblySlug)
  if (!assembly) {
    notFound()
  }

  const [booths, districtRaw] = await Promise.all([
    getAssemblyBooths(stateConfig.code, assembly.assemblyId),
    getBoothsDistrictName(stateConfig.code, districtSlug),
  ])

  const assemblyName = cleanName(assembly.name)
  const districtName = cleanName(districtRaw || assembly.districtName) || 'District'
  const stateName = stateConfig.name
  const assemblyUrl = `/${stateSlug}/assembly/${districtSlug}/${assembly.slug}`
  const districtUrl = `/${stateSlug}/district/${districtSlug}`
  const voters = votersPhrase(assembly.voters)
  const boothCount = booths.length

  let intro: string
  if (boothCount > 0) {
    intro = `${assemblyName} assembly constituency (${districtName} district, ${stateName}) has ${formatCount(boothCount)} polling booths${voters ? ` and ${voters}` : ''}.`
  } else {
    intro = `The booth-wise polling station list for ${assemblyName} assembly constituency (${districtName} district, ${stateName}) is not available yet.${voters ? ` The constituency has ${voters}.` : ''}`
  }

  return (
    <div className="container py-6">
      <Breadcrumbs
        items={[
          { name: stateName, url: `/${stateSlug}/dashboard` },
          { name: districtName, url: districtUrl },
          { name: assemblyName, url: assemblyUrl },
          { name: 'Booths', url: `${assemblyUrl}/booths` },
        ]}
      />

      <header className="mt-4 mb-6">
        <div className="border-l-4 border-red-600 pl-4 py-2">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Polling Booths in {assemblyName} Assembly Constituency
          </h1>
          <p className="text-xs uppercase tracking-wide text-muted-foreground mt-1">
            {districtName} district, {stateName}
          </p>
        </div>
        <p className="mt-4 max-w-3xl text-sm md:text-base text-foreground">{intro}</p>
        {boothCount > 0 && (
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            The table lists every booth with its polling station
            {booths.some((b) => b.streetName) ? ' and the streets or areas it covers' : ''}. Open a booth for
            its details{booths.some((b) => b.pdfLink) ? ' and the link to its voter list PDF' : ''}.
          </p>
        )}
        <nav aria-label="Related pages" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <Link href={assemblyUrl} className="text-red-600 hover:underline">
            {assemblyName} assembly profile and election results
          </Link>
          <Link href={districtUrl} className="text-red-600 hover:underline">
            All constituencies in {districtName} district
          </Link>
        </nav>
      </header>

      <BoothsPageClient
        booths={booths}
        assemblyId={assembly.assemblyId}
        assemblyName={assemblyName}
        boothBaseUrl={`${assemblyUrl}/booths`}
      />
    </div>
  )
}
