/**
 * Shared caching policy for public, read-only election data API routes.
 *
 * Election data only changes via seed/import scripts, so responses are cached
 * on the server (Next.js data cache via `unstable_cache`) and at the CDN.
 */

/** Server-side data cache lifetime for election data queries. */
export const DATA_REVALIDATE_SECONDS = 3600

/**
 * CDN cache headers for public election data responses: fresh for 1h, then served stale for at
 * most another 1h while revalidating. Combined with the 1h server cache, responses can be up to
 * ~3h old after an import; call revalidateTag() for the affected tags to refresh sooner.
 */
export const PUBLIC_CACHE_HEADERS = {
  'Cache-Control': `public, s-maxage=${DATA_REVALIDATE_SECONDS}, stale-while-revalidate=${DATA_REVALIDATE_SECONDS}`,
}

/** Short-lived CDN cache for per-query responses such as search. */
export const SHORT_CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
}
