/**
 * Rewrites the SEO title/description of live posts whose Search Console CTR was low
 * (90 days to 2026-12-06), so the snippet matches what people actually search for.
 * Only `meta.title` and `meta.description` change; content, slug and status are untouched.
 *
 *   post                                        impressions  CTR    top query
 *   uttar-pradesh-75-districts-political-regions   15,203   0.84%  "eastern up districts"
 *   dmk-vs-aiadmk-50-year-rivalry-tamil-nadu       13,552   0.61%  "dmk vs aiadmk", "dmk started year"
 *   tamil-nadu-electoral-zones-explained            6,064   0.56%  "delta district in tamilnadu"
 *   chennai-assembly-constituencies-guide           3,751   0.59%  "chennai assembly constituency list"
 *   coimbatore-kongu-belt-tamil-nadu-elections      2,498   0.88%  "kongu belt", "kongu belt districts"
 *
 * Every fact used below is stated in the post's own content. The root layout title template
 * appends "| IndiaStats.org", so titles carry no brand suffix.
 *
 * Run (production DB, via the infra firewall helper):
 *   ../dculus-infra/scripts/db-access.sh run env NODE_ENV=production DOTENV_CONFIG_PATH=.env.local \
 *     pnpm exec tsx scripts/update-post-meta.mts [--dry-run]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const UPDATES: Record<string, { title: string; description: string }> = {
  'uttar-pradesh-75-districts-political-regions': {
    title: "Eastern, Western & Central UP Districts: Uttar Pradesh's 5 Regions",
    description:
      'Which districts are in Eastern UP (Purvanchal), Western UP, Central UP (Awadh), Terai and Bundelkhand? District and seat counts for all five regions of Uttar Pradesh.',
  },
  'dmk-vs-aiadmk-50-year-rivalry-tamil-nadu': {
    title: 'DMK vs AIADMK: History, Founding Years and 50-Year Rivalry',
    description:
      'DMK was founded in 1949 and AIADMK in 1972. How the two parties alternated in power from 1967 to 2021, seat tallies since 1977, and how TVK broke the pattern in 2026.',
  },
  'tamil-nadu-electoral-zones-explained': {
    title: "Delta Districts, Kongu Belt & Tamil Nadu's Electoral Zones",
    description:
      "Tamil Nadu's delta districts are Nagapattinam, Tiruvarur and Thanjavur. Seats and districts in each electoral zone: Chennai, North, South, Kongu and Delta.",
  },
  'chennai-assembly-constituencies-guide': {
    title: 'Chennai Assembly Constituencies List: All 16 Seats',
    description:
      "List of Chennai's 16 assembly constituencies, from Harbour to Sholinganallur, with voter counts, election history and key political facts for each seat.",
  },
  'coimbatore-kongu-belt-tamil-nadu-elections': {
    title: 'Kongu Belt Districts and Elections: Coimbatore, Erode, Tiruppur',
    description:
      "The Kongu belt covers Coimbatore, Erode, Tiruppur, Salem, Namakkal and parts of Dharmapuri: 45 assembly seats in Tamil Nadu's most competitive region.",
  },
}

async function main() {
  const dryRun = process.argv.includes('--dry-run')
  const payload = await getPayload({ config })

  for (const [slug, meta] of Object.entries(UPDATES)) {
    const { docs } = await payload.find({
      collection: 'posts',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
    })
    const post = docs[0]
    if (!post) {
      console.log(`  - not found: ${slug}`)
      continue
    }
    // Payload updates from the latest version: if a newer unpublished draft exists, a write here
    // would copy that draft (and its _status) into the live post. Leave such posts alone.
    const { docs: latest } = await payload.find({
      collection: 'posts',
      where: { id: { equals: post.id } },
      draft: true,
      limit: 1,
      depth: 0,
    })
    if (latest[0]?._status !== 'published') {
      console.log(`  - skipped (has an unpublished draft; edit it in the admin): ${slug}`)
      continue
    }
    console.log(`  ${slug}\n    old: ${post.meta?.title}\n    new: ${meta.title}`)
    if (dryRun) continue

    await payload.update({
      collection: 'posts',
      id: post.id,
      // Revalidation runs inside Next only; the deployed pages pick this up on their next ISR cycle
      context: { disableRevalidate: true },
      data: { meta: { ...post.meta, title: meta.title, description: meta.description } },
    })
    console.log('    updated')
  }
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
