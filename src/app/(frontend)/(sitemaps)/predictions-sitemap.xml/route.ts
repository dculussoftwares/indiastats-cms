import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { predictorHref } from '@/utilities/predictorUrl'
import { getAllStates } from '@/config/states'
import { getServerSideURL } from '@/utilities/getURL'

const getPredictionsSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL = getServerSideURL()

    // Get all active predictors — include name so we can build the slug URL
    const predictorsResult = await payload.find({
      collection: 'predictors',
      where: { isActive: { equals: true } },
      overrideAccess: false,
      depth: 0,
      limit: 200,
      pagination: false,
      select: { id: true, name: true, updatedAt: true },
    })

    // Predictors carry no state field; a predictor belongs to a state when it has prediction
    // records for it. Collect (predictor, stateCode) pairs from the election-predictions rows.
    const predictionRows = await payload.find({
      collection: 'election-predictions',
      overrideAccess: false,
      depth: 0,
      limit: 100000,
      pagination: false,
      select: { predictor: true, stateCode: true, updatedAt: true },
    })

    // predictorId -> stateCode -> latest prediction updatedAt
    const predictorStates = new Map<string, Map<string, string>>()
    predictionRows.docs.forEach((row: any) => {
      const predictorId =
        row.predictor && typeof row.predictor === 'object' ? row.predictor.id : row.predictor
      if (predictorId == null || !row.stateCode) return
      const key = String(predictorId)
      const byState = predictorStates.get(key) ?? new Map<string, string>()
      const prev = byState.get(row.stateCode)
      if (!prev || (row.updatedAt && row.updatedAt > prev)) byState.set(row.stateCode, row.updatedAt ?? prev ?? '')
      predictorStates.set(key, byState)
    })

    const entries: {
      loc: string
      lastmod?: string
      priority: number
      changefreq: 'weekly' | 'hourly' | 'daily' | 'monthly'
    }[] = []

    getAllStates().forEach((state) => {
      const statePredictors = predictorsResult.docs.filter((predictor: any) =>
        predictorStates.get(String(predictor.id))?.has(state.code),
      )
      // The state's listing page only has real content when at least one predictor covers it.
      if (statePredictors.length === 0) return

      const latestFor = (predictor: any): string | undefined => {
        const candidates = [predictor.updatedAt, predictorStates.get(String(predictor.id))?.get(state.code)]
          .filter((d): d is string => Boolean(d))
          .sort()
        return candidates[candidates.length - 1]
      }
      const listingLastmod = statePredictors
        .map(latestFor)
        .filter((d): d is string => Boolean(d))
        .sort()
        .pop()

      entries.push({
        loc: `${SITE_URL}/${state.slug}/election-predictions`,
        ...(listingLastmod && { lastmod: listingLastmod }),
        priority: 0.8,
        changefreq: 'weekly' as const,
      })

      statePredictors.forEach((predictor: any) => {
        const lastmod = latestFor(predictor)
        entries.push({
          loc: `${SITE_URL}` + predictorHref(state.slug, String(predictor.id), predictor.name ?? ''),
          ...(lastmod && { lastmod }),
          priority: 0.7,
          changefreq: 'weekly' as const,
        })
      })
    })

    return entries
  },
  ['predictions-sitemap'],
  { tags: ['predictions-sitemap'], revalidate: 3600 },
)

export async function GET() {
  const sitemap = await getPredictionsSitemap()
  return getServerSideSitemap(sitemap)
}
