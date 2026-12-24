import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getServerSideURL } from '@/utilities/getURL'

type CollectionSlug =
  | 'pages'
  | 'posts'
  | 'districts'
  | 'assemblies'
  | 'predictors'
  | 'election-predictions'
  | 'live-election-results'

/**
 * Newest `updatedAt` across the given collections, or undefined when none is known.
 * Never falls back to "now": a lastmod that changes on every fetch is a false freshness signal.
 */
async function newestUpdatedAt(collections: CollectionSlug[], publishedOnly = false) {
  let payload: Awaited<ReturnType<typeof getPayload>>
  try {
    payload = await getPayload({ config })
  } catch {
    // Database unavailable: list the sitemaps without dates rather than failing the index
    return undefined
  }
  const dates = await Promise.all(
    collections.map(async (collection) => {
      try {
        const res = await payload.find({
          collection,
          overrideAccess: false,
          depth: 0,
          limit: 1,
          pagination: false,
          sort: '-updatedAt',
          ...(publishedOnly && { where: { _status: { equals: 'published' } } }),
          // Rows created ahead of counting day are not a data update
          ...(collection === 'live-election-results' && {
            where: { status: { not_equals: 'pending' } },
          }),
          select: { updatedAt: true },
        })
        return (res.docs[0] as { updatedAt?: string } | undefined)?.updatedAt
      } catch {
        return undefined
      }
    }),
  )
  return dates.filter((d): d is string => Boolean(d)).sort().pop()
}

const getSitemapIndexEntries = unstable_cache(
  async () => {
    const SITE_URL = getServerSideURL()
    const [pages, posts, districts, assemblies, predictions] = await Promise.all([
      // pages-sitemap also dates dashboard/election-results from election data
      Promise.all([
        newestUpdatedAt(['pages'], true),
        newestUpdatedAt(['assemblies', 'live-election-results']),
      ]).then((d) => d.filter((x): x is string => Boolean(x)).sort().pop()),
      newestUpdatedAt(['posts'], true),
      newestUpdatedAt(['districts']),
      newestUpdatedAt(['assemblies']),
      newestUpdatedAt(['predictors', 'election-predictions']),
    ])

    return [
      { loc: `${SITE_URL}/pages-sitemap.xml`, lastmod: pages },
      { loc: `${SITE_URL}/posts-sitemap.xml`, lastmod: posts },
      { loc: `${SITE_URL}/districts-sitemap.xml`, lastmod: districts },
      { loc: `${SITE_URL}/assemblies-sitemap.xml`, lastmod: assemblies },
      { loc: `${SITE_URL}/predictions-sitemap.xml`, lastmod: predictions },
    ]
  },
  ['sitemap-index'],
  { tags: ['sitemap-index'], revalidate: 3600 },
)

// next-sitemap's getServerSideSitemapIndex doesn't support per-entry lastmod.
// Generate the sitemap index XML directly; lastmod is the newest real updatedAt of the
// documents behind each child sitemap, and is omitted when unknown.
export async function GET() {
  const sitemaps = await getSitemapIndexEntries()

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map(
    (s) => `  <sitemap>
    <loc>${s.loc}</loc>${s.lastmod ? `\n    <lastmod>${s.lastmod}</lastmod>` : ''}
  </sitemap>`,
  )
  .join('\n')}
</sitemapindex>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
