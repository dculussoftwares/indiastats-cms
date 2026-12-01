/**
 * Load checked UP data (districts, current assemblies, election results 2002-2022) into a
 * LOCAL TEST database. Refuses to run against any other target.
 *
 * Sources: data-scraper/output/UP/*.csv (ECI) and public/geojson/uttar-pradesh-assemblies.json
 * (seat-to-district links). Re-running replaces the UP rows in the three collections.
 *
 * Run (from repo root):
 *   DATABASE_URI=postgresql://indiastats@127.0.0.1:5433/indiastats_up_test \
 *   R2_BUCKET= AZURE_STORAGE_CONNECTION_STRING= pnpm exec tsx scripts/load-up-test-db.mts
 */
import 'dotenv/config' // never overrides variables already set on the command line
import fs from 'node:fs'

// ── safety guard: runs before Payload (and so any connection) is loaded ──────
const target = new URL(process.env.DATABASE_URI || 'postgresql://missing/missing')
if (
  !['127.0.0.1', 'localhost'].includes(target.hostname) ||
  !target.pathname.endsWith('_test') ||
  target.search !== '' // a ?host= parameter would redirect the connection
) {
  console.error(`Refusing to load: target is ${target.hostname}${target.pathname}, not a local *_test database.`)
  process.exit(1)
}

const OUT = 'data-scraper/output/UP'
const YEARS = [2022, 2017, 2012, 2007, 2002]
// Seats on today's boundaries share one id across years; older seats get a year-scoped id.
const CURRENT_BOUNDARY_YEARS = new Set([2022, 2017, 2012])
// ECI codes that the UP config knows under another spelling. All other codes are kept as published.
const PARTY_CODES: Record<string, string> = { ADAL: 'ApnaDal(S)', NINSHAD: 'NISHAD', AAAP: 'AAP' }

type Row = Record<string, string>

function readCsv(path: string): Row[] {
  const text = fs.readFileSync(path, 'utf-8')
  const records: string[][] = []
  let record: string[] = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') {
      record.push(field)
      field = ''
    } else if (c === '\n') {
      record.push(field.replace(/\r$/, ''))
      records.push(record)
      record = []
      field = ''
    } else field += c
  }
  const [header, ...body] = records
  return body.map((r) => Object.fromEntries(header!.map((h, i) => [h, r[i] ?? ''])))
}

/** Blank stays unset (NULL in the database); it must never become 0. */
const optionalNumber = (v: string | undefined) => (v === undefined || v === '' ? undefined : Number(v))
const slugify = (s: string) => s.toLowerCase().replace(/[()]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const pad = (n: number, width: number) => String(n).padStart(width, '0')

const constituencies = Object.fromEntries(
  YEARS.map((y) => [y, new Map(readCsv(`${OUT}/constituencies_${y}.csv`).map((r) => [Number(r.ac_no), r]))]),
)

const geo = JSON.parse(fs.readFileSync('public/geojson/uttar-pradesh-assemblies.json', 'utf-8')) as {
  features: { properties: { ac: number; district: string } }[]
}
const districtOfSeat = new Map(geo.features.map((f) => [f.properties.ac, f.properties.district]))
const districtNames = [...new Set(districtOfSeat.values())].sort()
const districts = districtNames.map((name, i) => ({
  stateCode: 'UP',
  districtId: `up-dt${pad(i + 1, 2)}`,
  districtName: name,
  slug: `up-${slugify(name)}`,
}))
const districtByName = new Map(districts.map((d) => [d.districtName, d]))

const voterJson = (r: Row) => ({
  male: Number(r.electors_male),
  female: Number(r.electors_female),
  trans: Number(r.electors_other),
  total: Number(r.electors_total),
})

const seenSlugs = new Set<string>()
const assemblies = [...constituencies[2022]!.entries()].map(([no, seat]) => {
  const district = districtByName.get(districtOfSeat.get(no) ?? '')
  if (!district) throw new Error(`seat ${no}: no district in the map file`)
  let slug = `up-${slugify(seat.ac_name!)}`
  if (seenSlugs.has(slug)) slug = `${slug}-${no}`
  seenSlugs.add(slug)
  const previous = constituencies[2017]!.get(no)
  return {
    stateCode: 'UP',
    assemblyId: `up-ac${pad(no, 3)}`,
    name: seat.ac_name!,
    districtName: district.districtName,
    districtId: district.districtId,
    slug,
    noOfBooths: 0, // not collected
    voters: { ...voterJson(seat), isReservedAc: seat.reservation !== 'GEN' },
    // 2017 breakdown is blank for seats without a summary sheet
    lastElectionVoters: previous?.electors_male ? voterJson(previous) : null,
  }
})

// An export that is cut short must not replace good data. These are the checked row counts;
// 2002 is short of the report by the 9 candidates missing from its PDF (seat 403).
const EXPECTED_ROWS: Record<number, number> = { 2022: 4845, 2017: 5256, 2012: 6839, 2007: 6086, 2002: 5524 }
const SEATS = 403

const partial: string[] = []
const blankedPolled: Record<number, number[]> = {}
const history = YEARS.flatMap((year) => {
  const seats = constituencies[year]!
  for (const [no, seat] of seats) {
    // kept: the listed rows are real (winner and runner-up match the summary page), and
    // electors / votes polled come from that page, so their shares are right
    if (seat.check_status === 'incomplete_source') partial.push(`${year} seat ${no} (${seat.ac_name}): candidate list incomplete`)
  }
  const results = readCsv(`${OUT}/results_${year}.csv`)
  const covered = new Set(results.map((r) => Number(r.ac_no))).size
  if (seats.size !== SEATS || covered !== SEATS || results.length !== EXPECTED_ROWS[year]) {
    throw new Error(
      `${year}: incomplete export (${results.length}/${EXPECTED_ROWS[year]} rows, ${covered} seats with results, ${seats.size} seat records)`,
    )
  }
  return results.flatMap((r) => {
    const no = Number(r.ac_no)
    const seat = seats.get(no)!
    // 2007 and 2002 seats under review have disputed voter totals: leave them empty
    const disputed = (year === 2007 || year === 2002) && seat.check_status === 'needs_review'
    if (disputed && !(blankedPolled[year] ??= []).includes(no)) blankedPolled[year]!.push(no)
    const party = r.is_nota === 'yes' ? 'NOTA' : r.party!
    return [
      {
        stateCode: 'UP',
        assemblyId: CURRENT_BOUNDARY_YEARS.has(year) ? `up-ac${pad(no, 3)}` : `up-${year}-ac${pad(no, 3)}`,
        assemblyName: seat.ac_name!,
        assemblyNo: no,
        electionYear: year,
        totalVoters: optionalNumber(seat.electors_total),
        votesPolled: disputed ? undefined : optionalNumber(seat.votes_polled),
        candidateName: r.candidate_name!,
        candidateParty: PARTY_CODES[party] ?? party,
        candidateVotes: Number(r.total_votes),
      },
    ]
  })
})

async function main() {
  console.log(`target: ${target.hostname}:${target.port}${target.pathname}`)
  const { getPayload } = await import('payload')
  const { default: config } = await import('../src/payload.config')
  const { uttarPradeshConfig } = await import('../src/config/states/uttar-pradesh')
  const payload = await getPayload({ config })

  // one transaction for all four collections: any failure leaves the previous data in place
  const transactionID = await payload.db.beginTransaction()
  if (!transactionID) throw new Error('could not start a database transaction')
  const req = { transactionID }

  const replace = async (collection: 'districts' | 'assemblies' | 'election-history' | 'states', rows: object[]) => {
    await payload.db.deleteMany({ collection, where: { stateCode: { equals: 'UP' } }, req })
    for (const [i, data] of rows.entries()) {
      // one at a time: a transaction has a single connection
      await payload.create({ collection, data: data as never, depth: 0, req })
      if (i && i % 5000 === 0) console.log(`  ${collection}: ${i}/${rows.length}`)
    }
    console.log(`${collection}: ${rows.length} rows written`)
  }

  try {
    await replace('states', [
      {
        stateCode: 'UP',
        slug: uttarPradeshConfig.slug,
        name: uttarPradeshConfig.name,
        partyColors: uttarPradeshConfig.partyColors,
        mapGeoJson: uttarPradeshConfig.mapGeoJson,
      },
    ])
    await replace('districts', districts)
    await replace('assemblies', assemblies)
    await replace('election-history', history)
    await payload.db.commitTransaction(transactionID)
    console.log('committed')
  } catch (err) {
    await payload.db.rollbackTransaction(transactionID)
    console.error('rolled back: nothing was changed')
    throw err
  }

  console.log('loaded with an incomplete candidate list:', partial)
  console.log('votes polled left empty (disputed):', blankedPolled)
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
