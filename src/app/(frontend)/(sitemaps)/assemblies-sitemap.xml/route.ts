import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getServerSideURL } from '@/utilities/getURL'
import { stateCodeToSlug } from '@/config/states'

const getAssembliesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL = getServerSideURL()

    // Map districtId → slug (more reliable than districtName which can differ in bilingual strings)
    const districtsResult = await payload.find({
      collection: 'districts',
      overrideAccess: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      select: {
        districtId: true,
        slug: true,
      },
    })

    const districtIdToSlugMap: Record<string, string> = {}
    districtsResult.docs.forEach((d: any) => {
      if (d.districtId && d.slug) {
        districtIdToSlugMap[d.districtId] = d.slug
      }
    })

    // Get all states to map stateCode to stateSlug
    const statesResult = await payload.find({
      collection: 'states',
      overrideAccess: false,
      depth: 0,
      limit: 100,
      pagination: false,
      select: {
        stateCode: true,
        slug: true,
      },
    })

    const stateCodeToSlugMap: Record<string, string> = {}
    statesResult.docs.forEach((s: any) => {
      if (s.stateCode && s.slug) {
        stateCodeToSlugMap[s.stateCode] = s.slug
      }
    })

    // Get all assemblies — select districtId (not districtName) for reliable slug resolution
    const results = await payload.find({
      collection: 'assemblies',
      overrideAccess: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      select: {
        assemblyId: true,
        name: true,
        districtId: true,
        slug: true,
        stateCode: true,
        updatedAt: true,
      },
    })

    // Assemblies that actually have booth rows: the same rule the booths page uses for noindex
    const boothAssemblies = await payload.findDistinct({
      collection: 'booths',
      field: 'assemblyId',
      limit: 5000,
      depth: 0,
    })
    const hasBooths = new Set(
      boothAssemblies.values.map((v) => String((v as { assemblyId?: unknown }).assemblyId)),
    )

    const dateFallback = new Date().toISOString()

    const sitemap: Array<{
      loc: string
      lastmod: string
      priority: number
      changefreq: 'monthly' | 'weekly' | 'daily'
    }> = []

    if (results.docs) {
      results.docs
        .filter((assembly: any) => Boolean(assembly?.slug))
        .forEach((assembly: any) => {
          const districtSlug = districtIdToSlugMap[assembly.districtId]
          const stateSlug = stateCodeToSlug(assembly.stateCode)

          // Skip if districtSlug couldn't be resolved — would produce a 404 URL
          if (!districtSlug) return

          const assemblyUrl = `${SITE_URL}/${stateSlug}/assembly/${districtSlug}/${assembly.slug}`
          const lastmod = assembly.updatedAt || dateFallback

          sitemap.push({
            loc: assemblyUrl,
            lastmod,
            priority: 0.7,
            changefreq: 'monthly' as const,
          })

          // Booths sub-page only where booth rows exist (UP has none yet; those pages are noindex)
          if (!hasBooths.has(assembly.assemblyId)) return
          sitemap.push({
            loc: `${assemblyUrl}/booths`,
            lastmod,
            priority: 0.5,
            changefreq: 'monthly' as const,
          })
        })
    }

    return sitemap
  },
  ['assemblies-sitemap'],
  {
    tags: ['assemblies-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getAssembliesSitemap()

  return getServerSideSitemap(sitemap)
}
