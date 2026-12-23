import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getServerSideURL } from '@/utilities/getURL'

/**
 * Middleware to handle backwards-compatible redirects from old ID-based URLs
 * to new slug-based URLs and fix misrouted state paths.
 */

const DEFAULT_STATE_SLUG = 'tamil-nadu'

// IDs and slugs outside Tamil Nadu start with the state code (up-dt63, pb-ac001, pb-sujanpur)
const PREFIX_TO_STATE_SLUG: Record<string, string> = { up: 'uttar-pradesh', pb: 'punjab' }

/** State slug named by the first prefixed id/slug, else the fallback. */
function stateSlugFor(fallback: string, ...idsOrSlugs: string[]): string {
  for (const value of idsOrSlugs) {
    const slug = PREFIX_TO_STATE_SLUG[value.split('-', 1)[0]]
    if (slug && value.includes('-')) return slug
  }
  return fallback
}

// Regex patterns to detect old ID-based URLs
const OLD_ASSEMBLY_URL_PATTERN = /^\/([^/]+)\/assembly\/((?:(?:up|pb)-)?dt\d+)\/((?:(?:up|pb)-)?ac\d+)(\/.*)?$/
const OLD_DISTRICT_URL_PATTERN = /^\/([^/]+)\/district\/((?:(?:up|pb)-)?dt\d+)(\/.*)?$/
const OLD_ASSEMBLY_NO_STATE_PATTERN = /^\/assembly\/((?:(?:up|pb)-)?dt\d+)\/((?:(?:up|pb)-)?ac\d+)(\/.*)?$/
const OLD_DISTRICT_NO_STATE_PATTERN = /^\/district\/((?:(?:up|pb)-)?dt\d+)(\/.*)?$/
// Slug-based assembly URL (e.g. /tamil-nadu/assembly/chennai/villivakkam/booths)
const SLUG_ASSEMBLY_URL_PATTERN = /^\/([^/]+)\/assembly\/([^/]+)\/([^/]+)(\/.*)?$/

// Only this exact host is folded into the apex; localhost and preview hosts are untouched
const WWW_HOST = 'www.indiastats.org'
const CANONICAL_ORIGIN = 'https://indiastats.org'

// Cache for ID to slug mappings
let districtIdToSlug: Map<string, string> | null = null
let assemblyIdToSlug: Map<string, string> | null = null
// After a failed load, wait before retrying instead of caching empty maps forever
const RETRY_AFTER_FAILURE_MS = 60_000
let lastFailedLoadAt = 0

async function loadSlugMappings() {
  if (districtIdToSlug && assemblyIdToSlug) {
    return
  }
  if (Date.now() - lastFailedLoadAt < RETRY_AFTER_FAILURE_MS) {
    return
  }

  try {
    const baseUrl = getServerSideURL()
    const [districtRes, assemblyRes] = await Promise.all([
      fetch(`${baseUrl}/api/slug-mappings?type=districts`, { cache: 'force-cache' }),
      fetch(`${baseUrl}/api/slug-mappings?type=assemblies`, { cache: 'force-cache' }),
    ])

    // Keep whichever map loaded so one failing request doesn't disable the other's redirects
    if (!districtIdToSlug && districtRes.ok) {
      districtIdToSlug = new Map(Object.entries((await districtRes.json()).mappings || {}))
    }
    if (!assemblyIdToSlug && assemblyRes.ok) {
      assemblyIdToSlug = new Map(Object.entries((await assemblyRes.json()).mappings || {}))
    }
    if (!districtRes.ok || !assemblyRes.ok) {
      throw new Error(`slug-mappings responded ${districtRes.status}/${assemblyRes.status}`)
    }
  } catch (error) {
    console.error('Failed to load slug mappings:', error)
    lastFailedLoadAt = Date.now()
  }
}

// Cache for assembly slug -> districtId (to fix wrong or retired district slugs)
let assemblySlugToDistrictId: Map<string, string> | null = null
let assemblyDistrictsLoadedAt = 0
let assemblyDistrictsFailedAt = 0
const ASSEMBLY_DISTRICTS_TTL_MS = 60 * 60 * 1000
// How long a page request waits for the mappings before rendering without the correction
const MAPPING_LOOKUP_DEADLINE_MS = 1500

async function loadAssemblyDistricts() {
  if (assemblySlugToDistrictId && Date.now() - assemblyDistrictsLoadedAt < ASSEMBLY_DISTRICTS_TTL_MS) {
    return
  }
  if (Date.now() - assemblyDistrictsFailedAt < RETRY_AFTER_FAILURE_MS) {
    return
  }

  try {
    const baseUrl = getServerSideURL()
    const res = await fetch(
      `${baseUrl}/api/assemblies?limit=2000&pagination=false&depth=0&select[slug]=true&select[districtId]=true`,
      // Refreshed by the TTL above, so skip the data cache
      { cache: 'no-store' },
    )
    if (!res.ok) {
      throw new Error(`assemblies responded ${res.status}`)
    }
    const json = (await res.json()) as { docs?: Array<{ slug?: string; districtId?: string }> }
    const map = new Map<string, string>()
    for (const doc of json.docs || []) {
      if (doc.slug && doc.districtId) map.set(doc.slug, doc.districtId)
    }
    if (map.size === 0) {
      throw new Error('assemblies returned no docs')
    }
    assemblySlugToDistrictId = map
    assemblyDistrictsLoadedAt = Date.now()
  } catch (error) {
    console.error('Failed to load assembly districts:', error)
    assemblyDistrictsFailedAt = Date.now()
  }
}

/**
 * District slug for an assembly: its current district first (old URLs can carry a district ID
 * from before a district was split), then the district named in the URL. One redirect, not two.
 */
function resolveAssemblyDistrictSlug(assemblySlug: string, urlDistrictId: string): string | undefined {
  const currentDistrictId = assemblySlugToDistrictId?.get(assemblySlug)
  return (
    (currentDistrictId && districtIdToSlug?.get(currentDistrictId)) ||
    districtIdToSlug?.get(urlDistrictId)
  )
}

function getRequestHost(request: NextRequest): string {
  const raw = request.headers.get('x-forwarded-host') || request.headers.get('host') || ''
  return raw.split(',')[0].trim().split(':')[0].toLowerCase()
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 0. Fold www into the apex domain (path and query kept)
  if (getRequestHost(request) === WWW_HOST) {
    return NextResponse.redirect(`${CANONICAL_ORIGIN}${pathname}${request.nextUrl.search}`, {
      status: 301,
    })
  }

  // 1. Auto-redirect UP and Punjab URLs under the /tamil-nadu/ prefix
  const misfiled = pathname.match(/^\/tamil-nadu\/(?:assembly|district)\/((?:up|pb)-[^/]*)/)
  if (misfiled) {
    const correctedPath = pathname.replace(
      '/tamil-nadu/',
      `/${stateSlugFor(DEFAULT_STATE_SLUG, misfiled[1])}/`,
    )
    const newUrl = new URL(correctedPath, request.url)
    newUrl.search = request.nextUrl.search
    return NextResponse.redirect(newUrl, { status: 301 })
  }

  // 2. Handle old URLs missing stateSlug prefix entirely (e.g. /assembly/dt13/ac123/booths)
  const assemblyNoStateMatch = pathname.match(OLD_ASSEMBLY_NO_STATE_PATTERN)
  if (assemblyNoStateMatch) {
    const [, districtId, assemblyId, rest = ''] = assemblyNoStateMatch
    await Promise.all([loadSlugMappings(), loadAssemblyDistricts()])
    const stateSlug = stateSlugFor(DEFAULT_STATE_SLUG, assemblyId, districtId)
    const assemblySlug = assemblyIdToSlug?.get(assemblyId)
    const districtSlug = assemblySlug ? resolveAssemblyDistrictSlug(assemblySlug, districtId) : undefined

    if (districtSlug && assemblySlug) {
      const newUrl = new URL(
        `/${stateSlug}/assembly/${districtSlug}/${assemblySlug}${rest}`,
        request.url,
      )
      newUrl.search = request.nextUrl.search
      return NextResponse.redirect(newUrl, { status: 301 })
    }
  }

  const districtNoStateMatch = pathname.match(OLD_DISTRICT_NO_STATE_PATTERN)
  if (districtNoStateMatch) {
    const [, districtId, rest = ''] = districtNoStateMatch
    await loadSlugMappings()
    const stateSlug = stateSlugFor(DEFAULT_STATE_SLUG, districtId)
    const districtSlug = districtIdToSlug?.get(districtId)

    if (districtSlug) {
      const newUrl = new URL(
        `/${stateSlug}/district/${districtSlug}${rest}`,
        request.url,
      )
      newUrl.search = request.nextUrl.search
      return NextResponse.redirect(newUrl, { status: 301 })
    }
  }

  // 3. Handle old ID-based assembly URLs (e.g. /tamil-nadu/assembly/dt1/ac045)
  const assemblyMatch = pathname.match(OLD_ASSEMBLY_URL_PATTERN)
  if (assemblyMatch) {
    const [, stateSlug, districtId, assemblyId, rest = ''] = assemblyMatch
    await Promise.all([loadSlugMappings(), loadAssemblyDistricts()])
    const assemblySlug = assemblyIdToSlug?.get(assemblyId)
    const districtSlug = assemblySlug ? resolveAssemblyDistrictSlug(assemblySlug, districtId) : undefined

    if (districtSlug && assemblySlug) {
      const targetState = stateSlugFor(stateSlug, assemblyId, districtId)
      const newUrl = new URL(
        `/${targetState}/assembly/${districtSlug}/${assemblySlug}${rest}`,
        request.url,
      )
      newUrl.search = request.nextUrl.search
      return NextResponse.redirect(newUrl, { status: 301 })
    }
  }

  // 4. Handle old ID-based district URLs (e.g. /tamil-nadu/district/dt1)
  const districtMatch = pathname.match(OLD_DISTRICT_URL_PATTERN)
  if (districtMatch) {
    const [, stateSlug, districtId, rest = ''] = districtMatch
    await loadSlugMappings()
    const districtSlug = districtIdToSlug?.get(districtId)

    if (districtSlug) {
      const targetState = stateSlugFor(stateSlug, districtId)
      const newUrl = new URL(
        `/${targetState}/district/${districtSlug}${rest}`,
        request.url,
      )
      newUrl.search = request.nextUrl.search
      return NextResponse.redirect(newUrl, { status: 301 })
    }
  }

  // 5. Slug-based assembly URL with a wrong or retired district slug
  //    (e.g. /tamil-nadu/assembly/chennai-north/villivakkam -> /tamil-nadu/assembly/chennai/villivakkam).
  //    Done here so it is a real 301; the page's own redirect streams as a 200 + meta refresh.
  const slugAssemblyMatch = pathname.match(SLUG_ASSEMBLY_URL_PATTERN)
  if (slugAssemblyMatch) {
    const [, stateSlug, urlDistrictSlug, assemblySlug, rest = ''] = slugAssemblyMatch
    // Optional correction: never let a slow mapping fetch block the page itself
    await Promise.race([
      Promise.all([loadSlugMappings(), loadAssemblyDistricts()]),
      new Promise((resolve) => setTimeout(resolve, MAPPING_LOOKUP_DEADLINE_MS)),
    ])
    const districtId = assemblySlugToDistrictId?.get(assemblySlug)
    const districtSlug = districtId ? districtIdToSlug?.get(districtId) : undefined

    if (districtSlug && districtSlug !== urlDistrictSlug) {
      const targetState = stateSlugFor(stateSlug, assemblySlug)
      const newUrl = new URL(
        `/${targetState}/assembly/${districtSlug}/${assemblySlug}${rest}`,
        request.url,
      )
      newUrl.search = request.nextUrl.search
      return NextResponse.redirect(newUrl, { status: 301 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    // All frontend pages (for the www -> apex redirect). Skips API, admin, Next assets,
    // the /_e analytics proxy and any path with a file extension.
    '/((?!api|admin|_next/static|_next/image|_e/|favicon.ico|.*\\..*).*)',
    // Legacy ID and slug fixes for assembly and district paths
    '/:stateSlug/assembly/:path*',
    '/:stateSlug/district/:path*',
    '/assembly/:path*',
    '/district/:path*',
  ],
}
