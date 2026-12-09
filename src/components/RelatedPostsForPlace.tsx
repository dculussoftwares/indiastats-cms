import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'

interface PostSummary {
  title: string
  slug: string
  description: string
  publishedAt: string | null
}

/** All published posts, cached; 'posts-sitemap' is revalidated whenever a post changes. */
const getPublishedPosts = unstable_cache(
  async (): Promise<PostSummary[]> => {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'posts',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      sort: '-publishedAt',
      where: { _status: { equals: 'published' } },
      select: { title: true, slug: true, meta: true, publishedAt: true },
    })
    return result.docs
      .filter((post) => Boolean(post.slug && post.title))
      .map((post) => ({
        title: post.title,
        slug: post.slug as string,
        description: post.meta?.description ?? '',
        publishedAt: post.publishedAt ?? null,
      }))
  },
  ['related-posts-for-place-v1'],
  { tags: ['posts-sitemap'], revalidate: 3600 },
)

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Whole-word, case-insensitive match so "Agra" does not match "Agrarian". */
function mentions(text: string, name: string): boolean {
  const trimmed = name.trim()
  if (trimmed.length < 3) return false
  return new RegExp(`\\b${escapeRegExp(trimmed)}\\b`, 'i').test(text)
}

function formatDate(value: string | null): string | null {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

interface RelatedPostsForPlaceProps {
  stateCode: string
  stateName: string
  /** English place names (district / assembly), most specific first */
  placeNames: string[]
  limit?: number
}

export async function RelatedPostsForPlace({
  stateCode,
  stateName,
  placeNames,
  limit = 4,
}: RelatedPostsForPlaceProps) {
  let posts: PostSummary[]
  try {
    posts = await getPublishedPosts()
  } catch (error) {
    console.error(`RelatedPostsForPlace (${stateCode}): failed to load posts`, error)
    return null
  }
  if (posts.length === 0) return null

  const names = placeNames.filter(Boolean)
  const scored = posts.map((post, index) => {
    const text = `${post.title} ${post.description}`
    let score = 0
    names.forEach((name, i) => {
      // Earlier (more specific) names weigh more; title mentions weigh double
      const weight = Math.max(names.length - i, 1) * 10
      if (mentions(post.title, name)) score += weight * 2
      else if (mentions(text, name)) score += weight
    })
    if (mentions(text, stateName)) score += 1
    return { post, score, index }
  })

  const matched = scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.post)

  // Fall back to the latest posts when nothing mentions the place or state
  const selected = (matched.length > 0 ? matched : posts).slice(0, limit)
  if (selected.length === 0) return null

  return (
    <section className="mt-10" aria-labelledby="related-posts-heading">
      <h2
        id="related-posts-heading"
        className="mb-4 border-l-4 border-red-600 pl-3 text-xl font-bold"
      >
        Analysis &amp; stories
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {selected.map((post) => {
          const date = formatDate(post.publishedAt)
          return (
            <li key={post.slug}>
              <Link
                href={`/posts/${post.slug}`}
                className="block h-full rounded border border-border bg-card p-4 transition-colors hover:border-red-600"
              >
                <span className="block font-semibold leading-snug hover:underline">
                  {post.title}
                </span>
                {date && (
                  <time
                    dateTime={post.publishedAt ?? undefined}
                    className="mt-2 block text-xs uppercase tracking-wide text-muted-foreground"
                  >
                    {date}
                  </time>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
