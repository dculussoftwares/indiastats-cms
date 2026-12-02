/**
 * Route classification for analytics.
 *
 * Derives page_type, content_group and entity ids (state, district, assembly,
 * booth, year, post) from a URL path, so every event can be broken down by
 * "what kind of page" and "which state" without each page having to say so.
 *
 * Pure function: no window access, safe to unit test.
 */

export type PageType =
  | 'home'
  | 'state_home'
  | 'assembly'
  | 'booths'
  | 'booth'
  | 'district'
  | 'assembly_map'
  | 'caste_demographics'
  | 'dashboard'
  | 'election_analysis'
  | 'election_predictions'
  | 'election_results'
  | 'former_constituencies'
  | 'blog_post'
  | 'blog_list'
  | 'cms_page'
  | 'search'
  | 'share'
  | 'election_data'
  | 'static'
  | 'other'

/** Broad buckets for "which section of the site is read most". */
export type ContentGroup =
  | 'home'
  | 'constituency'
  | 'state_overview'
  | 'elections'
  | 'blog'
  | 'info'
  | 'tools'
  | 'other'

export interface RouteContext {
  page_type: PageType
  content_group: ContentGroup
  state_slug?: string
  district_slug?: string
  assembly_slug?: string
  booth_id?: string
  election_year?: number
  predictor_id?: string
  former_ac_no?: string
  post_slug?: string
  cms_page_slug?: string
}

const STATIC_PAGES = new Set(['about', 'contact', 'methodology', 'privacy-policy', 'terms'])

/** First path segments that are NOT a state slug. */
const RESERVED_TOP_LEVEL = new Set([
  ...STATIC_PAGES,
  'posts',
  'pages',
  'search',
  'share',
  'election-data',
  'next',
  'x-card',
  'admin',
  'api',
])

const GROUP: Record<PageType, ContentGroup> = {
  home: 'home',
  state_home: 'state_overview',
  assembly: 'constituency',
  booths: 'constituency',
  booth: 'constituency',
  district: 'state_overview',
  assembly_map: 'state_overview',
  caste_demographics: 'state_overview',
  dashboard: 'state_overview',
  election_analysis: 'elections',
  election_predictions: 'elections',
  election_results: 'elections',
  former_constituencies: 'constituency',
  election_data: 'elections',
  blog_post: 'blog',
  blog_list: 'blog',
  cms_page: 'info',
  static: 'info',
  search: 'tools',
  share: 'tools',
  other: 'other',
}

const toYear = (value?: string): number | undefined => {
  if (!value || !/^\d{4}$/.test(value)) return undefined
  return Number(value)
}

const safeDecode = (value: string): string => {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

const build = (page_type: PageType, extra: Omit<RouteContext, 'page_type' | 'content_group'> = {}): RouteContext => {
  const ctx: RouteContext = { page_type, content_group: GROUP[page_type] }
  for (const [key, value] of Object.entries(extra)) {
    if (value !== undefined && value !== '') (ctx as unknown as Record<string, unknown>)[key] = value
  }
  return ctx
}

export function classifyRoute(pathname: string): RouteContext {
  const path = (pathname || '/').split(/[?#]/)[0] ?? '/'
  const seg = path.split('/').filter(Boolean).map(safeDecode)

  if (seg.length === 0) return build('home')

  const [first, second, third, fourth, fifth, sixth] = seg

  if (!first) return build('home')

  // Non-state top-level routes
  if (RESERVED_TOP_LEVEL.has(first)) {
    if (STATIC_PAGES.has(first)) return build('static', { cms_page_slug: first })
    switch (first) {
      case 'posts':
        if (!second || second === 'page') return build('blog_list')
        return build('blog_post', { post_slug: second })
      case 'pages':
        return build('cms_page', { cms_page_slug: second })
      case 'search':
        return build('search')
      case 'share':
        return build('share')
      case 'election-data':
        return build('election_data')
      default:
        return build('other')
    }
  }

  // Everything else lives under /[stateSlug]
  const state_slug = first
  if (!second) return build('state_home', { state_slug })

  switch (second) {
    case 'assembly': {
      // /[state]/assembly/[district]/[assembly](/booths(/[boothId]))
      const base = { state_slug, district_slug: third, assembly_slug: fourth }
      if (fifth === 'booths') {
        return sixth ? build('booth', { ...base, booth_id: sixth }) : build('booths', base)
      }
      return build('assembly', base)
    }
    case 'district':
      return build('district', { state_slug, district_slug: third })
    case 'assembly-map':
      return build('assembly_map', { state_slug })
    case 'caste-demographics':
      return build('caste_demographics', { state_slug })
    case 'dashboard':
      return build('dashboard', { state_slug })
    case 'election-analysis':
      return build('election_analysis', { state_slug, election_year: toYear(third) })
    case 'election-predictions':
      return build('election_predictions', { state_slug, predictor_id: third })
    case 'election-results':
      return build('election_results', { state_slug })
    case 'former-constituencies':
      return build('former_constituencies', {
        state_slug,
        election_year: toYear(third),
        former_ac_no: fourth,
      })
    default:
      return build('other', { state_slug })
  }
}
