/**
 * Import one day of AdSense site totals into OpenPanel as `adsense_daily_stats`.
 *
 *   pnpm exec tsx --env-file=.env.adsense scripts/adsense-to-openpanel.mts                    # preview, 3 days ago
 *   pnpm exec tsx --env-file=.env.adsense scripts/adsense-to-openpanel.mts --date=2026-11-25  # preview a given day
 *   pnpm exec tsx --env-file=.env.adsense scripts/adsense-to-openpanel.mts --send             # send to OpenPanel
 *
 * Env: ADSENSE_ACCOUNT (accounts/pub-…), ADSENSE_OAUTH_CLIENT_ID, ADSENSE_OAUTH_CLIENT_SECRET,
 * ADSENSE_OAUTH_REFRESH_TOKEN; with --send also OPENPANEL_SERVER_CLIENT_ID and
 * OPENPANEL_SERVER_CLIENT_SECRET (a "write" client).
 *
 * Totals cover the whole AdSense account. Earnings are AdSense estimates in USD.
 *
 *   --catch-up   every unsent day from ADSENSE_IMPORT_START_DATE up to 3 days ago (14-day lookback)
 *
 * Duplicate protection: each date is recorded as "pending" before sending and "sent" afterwards.
 * A date left "pending" stops all sends until someone checks OpenPanel, then sets it to "sent" or
 * removes it. With ADSENSE_STATE_BRANCH set (GitHub Actions) the record is `sent.json` on that
 * branch; otherwise it is the local file .adsense-sent.json. The two are NOT shared, so once the
 * workflow is in use, send only through the workflow.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const LOCAL_STATE_FILE = '.adsense-sent.json'
const LOOKBACK_DAYS = 14
const OPENPANEL_TRACK_URL = 'https://analytics.dculus.com/api/track'

const env = (name: string): string => {
  const value = process.env[name]
  if (!value) throw new Error(`Missing env var ${name}`)
  return value
}

// Never include response bodies in errors: token responses can carry secrets.
const request = async (label: string, url: string, init?: RequestInit): Promise<Response> => {
  const res = await fetch(url, init)
  if (!res.ok) throw new Error(`${label} failed: HTTP ${res.status}`)
  return res
}

type State = Record<string, 'pending' | 'sent'>

const stateBranch = process.env.ADSENSE_STATE_BRANCH
let stateSha: string | undefined

const github = (path: string, init?: RequestInit): Promise<Response> =>
  fetch(`https://api.github.com/repos/${env('GITHUB_REPOSITORY')}/${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${env('GITHUB_TOKEN')}`,
    },
  })

// Any error other than "not there yet" must stop the run: an unreadable record is not an empty one.
const loadState = async (): Promise<State> => {
  if (!stateBranch) {
    return existsSync(LOCAL_STATE_FILE) ? JSON.parse(readFileSync(LOCAL_STATE_FILE, 'utf8')) : {}
  }
  const branch = await github(`git/ref/heads/${stateBranch}`)
  if (branch.status === 404) {
    const created = await github('git/refs', {
      method: 'POST',
      body: JSON.stringify({ ref: `refs/heads/${stateBranch}`, sha: env('GITHUB_SHA') }),
    })
    if (!created.ok) throw new Error(`Creating the state branch failed: HTTP ${created.status}`)
  } else if (!branch.ok) {
    throw new Error(`Reading the state branch failed: HTTP ${branch.status}`)
  }
  const file = await github(`contents/sent.json?ref=${stateBranch}`)
  if (file.status === 404) return {}
  if (!file.ok) throw new Error(`Reading the sent record failed: HTTP ${file.status}`)
  const body = (await file.json()) as { sha: string; content: string }
  stateSha = body.sha
  return JSON.parse(Buffer.from(body.content, 'base64').toString('utf8'))
}

const saveState = async (state: State, message: string): Promise<void> => {
  const json = `${JSON.stringify(state, Object.keys(state).sort(), 2)}\n`
  if (!stateBranch) {
    writeFileSync(LOCAL_STATE_FILE, json)
    return
  }
  // Passing the previous sha makes GitHub reject the write if someone else changed the record.
  const res = await github('contents/sent.json', {
    method: 'PUT',
    body: JSON.stringify({
      message,
      branch: stateBranch,
      content: Buffer.from(json).toString('base64'),
      ...(stateSha ? { sha: stateSha } : {}),
    }),
  })
  if (!res.ok) throw new Error(`Saving the sent record failed: HTTP ${res.status}`)
  stateSha = ((await res.json()) as { content: { sha: string } }).content.sha
}

const args = process.argv.slice(2)
const send = args.includes('--send')
const catchUp = args.includes('--catch-up')
const dateArg = args.find((a) => a.startsWith('--date='))?.slice('--date='.length)

const daysAgo = (n: number): string =>
  new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10)

const isDate = (value: string): boolean => /^\d{4}-\d{2}-\d{2}$/.test(value)

if (dateArg !== undefined && !isDate(dateArg)) throw new Error('--date must be YYYY-MM-DD')
if (dateArg && catchUp) throw new Error('Use either --date or --catch-up')
if (send && process.env.GITHUB_ACTIONS && !stateBranch) {
  throw new Error('ADSENSE_STATE_BRANCH is required to send from GitHub Actions')
}

let dates = [dateArg ?? daysAgo(3)]
if (catchUp) {
  const start = env('ADSENSE_IMPORT_START_DATE')
  if (!isDate(start)) throw new Error('ADSENSE_IMPORT_START_DATE must be YYYY-MM-DD')
  dates = Array.from({ length: LOOKBACK_DAYS }, (_, i) => daysAgo(3 + LOOKBACK_DAYS - 1 - i)).filter(
    (d) => d >= start,
  )
}

const state: State = send || catchUp ? await loadState() : {}
const unclear = Object.keys(state).filter((d) => state[d] === 'pending')
if (send && unclear.length) {
  throw new Error(
    `Unclear earlier send for ${unclear.join(', ')}. Check OpenPanel, then fix the sent record.`,
  )
}
dates = dates.filter((d) => {
  if (state[d] !== 'sent') return true
  console.log(`${d} was already sent; skipping.`)
  return false
})
if (!dates.length) {
  console.log('Nothing to import.')
  process.exit(0)
}

const token = (await (
  await request('Google token refresh', 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: env('ADSENSE_OAUTH_CLIENT_ID'),
      client_secret: env('ADSENSE_OAUTH_CLIENT_SECRET'),
      refresh_token: env('ADSENSE_OAUTH_REFRESH_TOKEN'),
    }),
  })
).json()) as { access_token: string }

const importDay = async (date: string): Promise<void> => {
  const [year, month, day] = date.split('-').map(Number)
  const query = new URLSearchParams({ dateRange: 'CUSTOM', currencyCode: 'USD', dimensions: 'DATE' })
  for (const edge of ['startDate', 'endDate']) {
    query.set(`${edge}.year`, String(year))
    query.set(`${edge}.month`, String(month))
    query.set(`${edge}.day`, String(day))
  }
  const metrics = {
    ESTIMATED_EARNINGS: 'earnings_usd',
    PAGE_VIEWS: 'page_views',
    IMPRESSIONS: 'impressions',
    CLICKS: 'clicks',
  }
  for (const metric of Object.keys(metrics)) query.append('metrics', metric)

  const report = (await (
    await request(
      'AdSense report',
      `https://adsense.googleapis.com/v2/${env('ADSENSE_ACCOUNT')}/reports:generate?${query}`,
      { headers: { Authorization: `Bearer ${token.access_token}` } },
    )
  ).json()) as { headers?: { name: string }[]; rows?: { cells: { value: string }[] }[] }

  const row = report.rows?.[0]
  if (!row) {
    // Not recorded, so a later catch-up run tries this date again.
    console.log(`AdSense returned no data for ${date}; nothing to send.`)
    return
  }

  const properties: Record<string, string | number> = {
    report_date: date,
    currency: 'USD',
    // Midday UTC keeps the event on the report date across nearby timezones.
    __timestamp: `${date}T12:00:00Z`,
  }
  for (const [metric, property] of Object.entries(metrics)) {
    const index = report.headers?.findIndex((h) => h.name === metric) ?? -1
    const value = Number(row.cells[index]?.value)
    if (!Number.isFinite(value)) throw new Error(`AdSense report is missing ${metric}`)
    properties[property] = value
  }

  console.log(JSON.stringify({ name: 'adsense_daily_stats', properties }, null, 2))

  if (!send) {
    console.log('Preview only. Add --send to send this to OpenPanel.')
    return
  }
  // Resolve credentials first, so a missing one cannot leave the date "pending".
  const headers = {
    'Content-Type': 'application/json',
    'openpanel-client-id': env('OPENPANEL_SERVER_CLIENT_ID'),
    'openpanel-client-secret': env('OPENPANEL_SERVER_CLIENT_SECRET'),
  }
  state[date] = 'pending'
  await saveState(state, `adsense import: sending ${date}`)
  await request('OpenPanel track', OPENPANEL_TRACK_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ type: 'track', payload: { name: 'adsense_daily_stats', properties } }),
  })
  state[date] = 'sent'
  await saveState(state, `adsense import: sent ${date}`)
  console.log(`Sent ${date}.`)
}

for (const date of dates) await importDay(date)
