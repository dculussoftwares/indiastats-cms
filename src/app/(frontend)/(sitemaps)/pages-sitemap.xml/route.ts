import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getAllStates } from '@/config/states'
import { getServerSideURL } from '@/utilities/getURL'

const getPagesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL = getServerSideURL()

    const results = await payload.find({
      collection: 'pages',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    // lastmod is only emitted when a real modification date exists. Static pages have none,
    // so they omit it rather than sending "now" (which Google learns to ignore).
    const latestUpdatedAt = async (
      collection: 'assemblies' | 'live-election-results',
      stateCode: string,
    ): Promise<string | undefined> => {
      try {
        const res = await payload.find({
          collection,
          overrideAccess: false,
          depth: 0,
          limit: 1,
          pagination: false,
          sort: '-updatedAt',
          where: {
            stateCode: { equals: stateCode },
            // Rows created ahead of counting day are not a data update
            ...(collection === 'live-election-results' && { status: { not_equals: 'pending' } }),
          },
          select: { updatedAt: true },
        })
        return (res.docs[0] as { updatedAt?: string } | undefined)?.updatedAt || undefined
      } catch {
        return undefined
      }
    }
    const newest = (...dates: Array<string | undefined>): string | undefined =>
      dates.filter((d): d is string => Boolean(d)).sort().pop()

    type Entry = {
      loc: string
      lastmod?: string
      priority?: number
      changefreq?: 'monthly' | 'weekly' | 'daily' | 'hourly'
    }

    const stateEntries = await Promise.all(
      getAllStates().map(async (state) => {
        const [assembliesUpdated, resultsUpdated] = await Promise.all([
          latestUpdatedAt('assemblies', state.code),
          latestUpdatedAt('live-election-results', state.code),
        ])
        const dataUpdated = newest(assembliesUpdated, resultsUpdated)

        // The bare state URL (/tamil-nadu) permanently redirects to /dashboard, so the
        // dashboard is the state home page listed here.
        const statePages: Entry[] = [
          {
            loc: `${SITE_URL}/${state.slug}/dashboard`,
            ...(dataUpdated && { lastmod: dataUpdated }),
            priority: 1.0,
            changefreq: 'daily',
          },
          {
            loc: `${SITE_URL}/${state.slug}/assembly-map`,
            priority: 0.7,
            changefreq: 'monthly',
          },
          {
            loc: `${SITE_URL}/${state.slug}/election-results`,
            ...(resultsUpdated && { lastmod: resultsUpdated }),
            priority: 0.9,
            changefreq: 'daily',
          },
        ]

        if (state.reservedSeatsPage) {
          statePages.push({
            loc: `${SITE_URL}/${state.slug}/reserved-constituencies`,
            priority: 0.7,
            changefreq: 'monthly',
          })
        }

        // Only include caste demographics if state has data (TN currently)
        if (state.code === 'TN') {
          statePages.push({
            loc: `${SITE_URL}/${state.slug}/caste-demographics`,
            priority: 0.6,
            changefreq: 'monthly',
          })
        }

        // Only include election analysis for valid election years of that state
        const validAnalysisYears = (state.electionYears || []).filter((year: number) => year >= 2016)
        const latestYear = Math.max(...validAnalysisYears)
        for (const year of validAnalysisYears) {
          statePages.push({
            loc: `${SITE_URL}/${state.slug}/election-analysis/${year}`,
            priority: year === latestYear ? 0.8 : 0.7,
            changefreq: 'monthly',
          })
        }

        return statePages
      }),
    )

    const defaultSitemap: Entry[] = [
      // Utility / info pages — low priority, infrequent change
      { loc: `${SITE_URL}/search`,         priority: 0.3, changefreq: 'monthly' },
      { loc: `${SITE_URL}/posts`,          priority: 0.5, changefreq: 'monthly' },
      { loc: `${SITE_URL}/about`,          priority: 0.3, changefreq: 'monthly' },
      { loc: `${SITE_URL}/methodology`,    priority: 0.3, changefreq: 'monthly' },
      { loc: `${SITE_URL}/contact`,        priority: 0.3, changefreq: 'monthly' },
      { loc: `${SITE_URL}/terms`,          priority: 0.3, changefreq: 'monthly' },
      { loc: `${SITE_URL}/privacy-policy`, priority: 0.3, changefreq: 'monthly' },
      // Top-level election data page
      { loc: `${SITE_URL}/election-data`,  priority: 0.8, changefreq: 'weekly' },
      // State-specific pages (one set per registered state)
      ...stateEntries.flat(),
    ]

    const sitemap = results.docs
      ? results.docs
          .filter((page) => Boolean(page?.slug))
          .map((page): Entry => {
            return {
              loc: page?.slug === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${page?.slug}`,
              ...(page.updatedAt && { lastmod: page.updatedAt }),
            }
          })
      : []

    return [...defaultSitemap, ...sitemap]
  },
  ['pages-sitemap'],
  {
    tags: ['pages-sitemap'],
    revalidate: 3600,
  },
)

export async function GET() {
  const sitemap = await getPagesSitemap()

  return getServerSideSitemap(sitemap)
}
