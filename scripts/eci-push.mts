#!/usr/bin/env tsx
/**
 * ECI Scrape + Push
 * Usage:
 *   pnpm eci:push                      # Tamil Nadu, current year
 *   pnpm eci:push --state=UP --year=2027 --base-url=https://results.eci.gov.in/<ResultFolder>
 *   pnpm eci:push --state=PB --year=2027 --base-url=https://results.eci.gov.in/<ResultFolder>
 *
 * --base-url is the folder that holds the candidateswise-S<code><n>.htm pages. Only Tamil Nadu
 * 2026 has a built-in one. --headless hides the browser window.
 *
 * Scrapes every constituency of one state from the ECI website using Playwright (real browser,
 * bypasses Akamai WAF), then updates that state's existing rows for that year in PostgreSQL.
 *
 * Requires: chromium installed (pnpm exec playwright install chromium)
 */

import { chromium } from 'playwright'
import { createRequire } from 'module'

const require = createRequire(import.meta.url)
const { Pool } = require('pg')
// Loaded with require: the state configs are CommonJS to Node, so named ESM imports fail
const { punjabConfig } = require('../src/config/states/punjab') as typeof import('../src/config/states/punjab')
const { tamilNaduConfig } = require('../src/config/states/tamil-nadu') as typeof import('../src/config/states/tamil-nadu')
const { uttarPradeshConfig } = require('../src/config/states/uttar-pradesh') as typeof import('../src/config/states/uttar-pradesh')

const arg = (name: string) =>
  process.argv.find(a => a.startsWith(`--${name}=`))?.slice(name.length + 3)

const STATES = {
  TN: { config: tamilNaduConfig, eciCode: 'S22', idPrefix: '' },
  UP: { config: uttarPradeshConfig, eciCode: 'S24', idPrefix: 'up-' },
  PB: { config: punjabConfig, eciCode: 'S19', idPrefix: 'pb-' },
}

const STATE_CODE = (arg('state') ?? 'TN').toUpperCase() as keyof typeof STATES
if (!Object.hasOwn(STATES, STATE_CODE)) throw new Error(`--state must be one of ${Object.keys(STATES).join(', ')}`)
const { config: STATE, eciCode: ECI_CODE, idPrefix: ID_PREFIX } = STATES[STATE_CODE]
const SEATS = STATE.assemblyCount

// --year=NNNN, default current year
const ELECTION_YEAR = parseInt(arg('year') ?? String(new Date().getFullYear()))

const BASE_URL = (
  arg('base-url') ??
  (STATE_CODE === 'TN' && ELECTION_YEAR === 2026 ? 'https://results.eci.gov.in/ResultAcGenMay2026' : '')
).replace(/\/+$/, '')
// Without this, one election's pages could be written into another year's rows
if (!BASE_URL) throw new Error(`--base-url is required for ${STATE_CODE} ${ELECTION_YEAR}`)

console.log(`📅 ${STATE.name} ${ELECTION_YEAR}: ${BASE_URL}`)

const CONN = process.env.DATABASE_URI
if (!CONN) throw new Error('DATABASE_URI env var is required')
const LOCAL_DB = ['localhost', '127.0.0.1'].includes(new URL(CONN).hostname)
const poolConfig = { connectionString: CONN, ssl: LOCAL_DB ? false : { rejectUnauthorized: false } }

// IndexNow lets Bing/Yandex/Seznam recrawl instantly instead of waiting on their normal
// crawl schedule — valuable on counting day when 234 pages change within minutes.
// Key must also be hosted at https://indiastats.org/{key}.txt containing just the key.
const INDEXNOW_KEY = '6dee7159ae76b5e18287aed2666b80e2'
const SITE_HOST = 'indiastats.org'

const PARTY_NAME_MAP: Record<string, string> = {
  'Tamilaga Vettri Kazhagam': 'TVK',
  'Dravida Munnetra Kazhagam': 'DMK',
  'All India Anna Dravida Munnetra Kazhagam': 'AIADMK',
  'Indian National Congress': 'INC',
  'Bharatiya Janata Party': 'BJP',
  'Pattali Makkal Katchi': 'PMK',
  'Viduthalai Chiruthaigal Katchi': 'VCK',
  'Indian Union Muslim League': 'IUML',
  'Communist Party of India (Marxist)': 'CPIM',
  'Communist Party of India': 'CPI',
  'Amma Makkal Munnettra Kazagam': 'AMMK',
  'Desiya Murpokku Dravida Kazhagam': 'DMDK',
  'Naam Tamilar Katchi': 'NTK',
  'Makkal Needhi Maiam': 'MNM',
}

// ECI names for UP / Punjab parties that are not in the state config
const EXTRA_PARTY_NAMES: Record<string, string> = {
  'NIRBAL INDIAN SHOSHIT HAMARA AAM DAL': 'NISHAD',
  'AZAD SAMAJ PARTY (KANSHI RAM)': 'ASPKR',
  'NONE OF THE ABOVE': 'NOTA',
}

// Tamil Nadu keeps its own list: its stored codes differ from the state config (e.g. CPIM)
function partyCodeFor(name: string): string {
  if (STATE_CODE === 'TN') return PARTY_NAME_MAP[name] || name
  const key = name.toUpperCase()
  return STATE.partyNameMap[key] || EXTRA_PARTY_NAMES[key] || name
}

type Candidate = { name: string; candidateName: string; votes: number }
type ConstResult = {
  constNo: number
  top: Candidate[]
  nota: number
  totalVotes: number
  currentRound: number
  totalRounds: number
  status: string
}

// ── Scrape ──────────────────────────────────────────────────────────────────

async function scrapeAll(): Promise<ConstResult[]> {
  console.log('🌐 Launching browser...')
  const browser = await chromium.launch({
    headless: process.argv.includes('--headless'),
    args: [
      '--disable-blink-features=AutomationControlled',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
    ],
  })
  const ctx = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    viewport: { width: 1366, height: 768 },
    locale: 'en-IN',
    extraHTTPHeaders: {
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-IN,en;q=0.9',
      'Accept-Encoding': 'gzip, deflate, br',
      'Sec-CH-UA': '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
      'Sec-CH-UA-Mobile': '?0',
      'Sec-CH-UA-Platform': '"macOS"',
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-User': '?1',
      'Upgrade-Insecure-Requests': '1',
    },
  })
  // Mask automation fingerprint
  await ctx.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined })
    // @ts-ignore
    delete window.__playwright
    // @ts-ignore
    delete window.__pw_manual
  })
  const page = await ctx.newPage()

  const results: ConstResult[] = []

  for (let n = 1; n <= SEATS; n++) {
    const url = `${BASE_URL}/candidateswise-${ECI_CODE}${n}.htm`
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 })
      await page.waitForTimeout(800)

      const text = await page.evaluate(() => document.body.innerText)
      const lines = text.split('\n').map(l => l.trim()).filter(Boolean)

      if (!text.toLowerCase().includes(STATE.name.toLowerCase())) {
        throw new Error(`page does not mention ${STATE.name}`)
      }

      // Parse round info (handles both "Round: 20 of 23" and "Round: 20/23" formats)
      const roundMatch = text.match(/Round[^:]*:\s*(\d+)\s*(?:\/|of)\s*(\d+)/i)
      const currentRound = roundMatch ? parseInt(roundMatch[1]) : 1
      const totalRounds = roundMatch ? parseInt(roundMatch[2]) : 1
      const status = currentRound >= totalRounds ? 'declared' : 'counting'

      // Parse candidates
      const candidates: Candidate[] = []
      const voteRegex = /^([\d,]+)\s*\(\s*[+\-\s][\d,\s]+\)$/
      let nota = 0
      let totalVotes = 0

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        if (line.toUpperCase() === 'NOTA') {
          const nextLine = lines[i + 1] || ''
          const m = nextLine.replace(/,/g, '').match(/^(\d+)/)
          if (m) nota = parseInt(m[1])
        }
        if (line.toLowerCase().includes('total votes') || line.toLowerCase().includes('total valid votes')) {
          const nextLine = lines[i + 1] || ''
          const m = nextLine.replace(/,/g, '').match(/^(\d+)/)
          if (m) totalVotes = parseInt(m[1])
        }
      }

      // Parse candidate rows: new ECI format is votes → candidate name → party name
      for (let i = 0; i < lines.length - 2; i++) {
        const voteLine = lines[i]
        if (!voteRegex.test(voteLine)) continue
        const rawVotes = voteLine.split('(')[0].replace(/,/g, '').trim()
        const votes = parseInt(rawVotes)
        if (isNaN(votes) || votes < 0) continue

        const candidateName = lines[i + 1]
        const partyName = lines[i + 2]
        if (!partyName || !candidateName || partyName.match(/^\d/) || candidateName.match(/^\d/)) continue

        candidates.push({ name: partyName, candidateName, votes })
        i += 2
      }

      candidates.sort((a, b) => b.votes - a.votes)
      const top = candidates.slice(0, 5)

      if (!totalVotes && candidates.length) {
        totalVotes = candidates.reduce((s, c) => s + c.votes, 0) + nota
      }

      results.push({ constNo: n, top, nota, totalVotes, currentRound, totalRounds, status })

      if (n % 20 === 0) console.log(`  Scraped ${n}/${SEATS}...`)
    } catch (e) {
      console.warn(`  ⚠️  Failed to scrape n=${n}: ${(e as Error).message}`)
    }
  }

  await browser.close()
  console.log(`✅ Scraped ${results.length} constituencies`)
  return results
}

// ── Push to DB ───────────────────────────────────────────────────────────────

async function pushToDB(data: ConstResult[]) {
  console.log('🗄️  Connecting to PostgreSQL...')
  const pool = new Pool(poolConfig)
  const client = await pool.connect()

  const { rows: parentRows } = await client.query(
    'SELECT id, assembly_id FROM live_election_results WHERE state_code = $1 AND year = $2',
    [STATE_CODE, ELECTION_YEAR]
  )
  const idMap: Record<string, string> = {}
  for (const r of parentRows) idMap[r.assembly_id] = r.id

  let updated = 0, skipped = 0
  const updatedAssemblyIds: string[] = []

  for (const row of data) {
    const assemblyId = `${ID_PREFIX}ac${String(row.constNo).padStart(3, '0')}`
    const parentId = idMap[assemblyId]
    // No votes on the page (not started, error page): leave the row as it is
    if (!parentId || !row.top.some(c => c.votes > 0)) { skipped++; continue }

    await client.query('DELETE FROM live_election_results_parties WHERE _parent_id = $1', [parentId])

    for (let i = 0; i < row.top.length; i++) {
      const c = row.top[i]
      const partyCode = partyCodeFor(c.name)
      const uuid = crypto.randomUUID()
      await client.query(
        'INSERT INTO live_election_results_parties (_order, _parent_id, id, name, candidate_name, votes) VALUES ($1,$2,$3,$4,$5,$6)',
        [i + 1, parentId, uuid, partyCode, c.candidateName, c.votes]
      )
    }

    const newStatus = row.status === 'declared' ? 'declared' : 'leading'
    await client.query(
      `UPDATE live_election_results
       SET current_round=$1, total_rounds=$2,
           status=$3::enum_live_election_results_status,
           votes=$4, nota_votes=$5,
           updated_at=NOW(), eci_last_updated_at=NOW()
       WHERE id=$6`,
      [row.currentRound, row.totalRounds, newStatus, row.totalVotes, row.nota || 0, parentId]
    )
    updated++
    updatedAssemblyIds.push(assemblyId)
  }

  client.release()
  await pool.end()
  console.log(`✅ Updated ${updated} constituencies, skipped ${skipped}`)

  // Summary
  const pool2 = new Pool(poolConfig)
  const { rows } = await pool2.query(
    `SELECT status, count(*) FROM live_election_results WHERE state_code=$1 AND year=$2 GROUP BY status ORDER BY count DESC`,
    [STATE_CODE, ELECTION_YEAR]
  )
  const { rows: partyRows } = await pool2.query(
    `SELECT p.name, count(*) as seats
     FROM live_election_results_parties p
     JOIN live_election_results e ON e.id = p._parent_id
     WHERE e.state_code=$1 AND e.year=$2 AND p._order=1
     GROUP BY p.name ORDER BY seats DESC LIMIT 8`,
    [STATE_CODE, ELECTION_YEAR]
  )
  await pool2.end()

  console.log('\nStatus:', rows.map((r: any) => `${r.status}:${r.count}`).join(', '))
  console.log('Leading party:', partyRows.map((r: any) => `${r.name}:${r.seats}`).join(', '))

  return updatedAssemblyIds
}

// ── IndexNow ─────────────────────────────────────────────────────────────────

async function submitToIndexNow(assemblyIds: string[]) {
  // A local database means a rehearsal: don't ping search engines
  if (!assemblyIds.length || LOCAL_DB) return
  try {
    const pool = new Pool(poolConfig)
    const { rows } = await pool.query(
      `SELECT a.assembly_id, a.slug AS assembly_slug, d.slug AS district_slug
       FROM assemblies a
       JOIN districts d ON d.district_id = a.district_id
       WHERE a.assembly_id = ANY($1) AND a.state_code = $2`,
      [assemblyIds, STATE_CODE]
    )
    await pool.end()

    const urlList = rows
      .filter((r: any) => r.assembly_slug && r.district_slug)
      .map((r: any) => `https://${SITE_HOST}/${STATE.slug}/assembly/${r.district_slug}/${r.assembly_slug}`)

    if (!urlList.length) {
      console.warn('⚠️  IndexNow: no resolvable URLs, skipping')
      return
    }

    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: SITE_HOST,
        key: INDEXNOW_KEY,
        keyLocation: `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    })

    if (res.ok) {
      console.log(`✅ IndexNow: submitted ${urlList.length} URLs (${res.status})`)
    } else {
      console.warn(`⚠️  IndexNow: submission failed (${res.status} ${res.statusText})`)
    }
  } catch (e) {
    // Best-effort — never let IndexNow failures block the live-results push
    console.warn(`⚠️  IndexNow: submission error — ${(e as Error).message}`)
  }
}

// ── Main ─────────────────────────────────────────────────────────────────────

const data = await scrapeAll()
const updatedAssemblyIds = await pushToDB(data)
await submitToIndexNow(updatedAssemblyIds)
