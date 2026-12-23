import { NextResponse } from 'next/server'
import {
  SITE_TOTALS,
  SITE_URL,
  STATE_COVERAGE_TEXT,
  STATE_NAMES_TEXT,
  STATE_STATS,
} from '@/config/siteStats'

const STATE_COVERAGE_LINES = STATE_STATS.map(
  (s) =>
    `- **${s.name}:** ${s.assemblies} assembly constituencies across ${s.districts} districts; ${s.boothsLabel} polling booths; ${s.electorsLabel} registered voters; election history ${s.historyStartYear}–${s.latestElectionYear}`,
).join('\n')

const CONTENT = `# IndiaStats.org — Full Content Index

> Free, non-partisan assembly election data for Indian states. Covers ${SITE_TOTALS.assemblies} assembly constituencies in ${STATE_NAMES_TEXT} — ${STATE_COVERAGE_TEXT} — with candidate-level election results, booth-level voter data and constituency profiles. Data sourced from the Election Commission of India.

## Platform Overview

IndiaStats.org provides free, non-partisan Indian election data. The platform is built on PayloadCMS and Next.js, with data sourced from the Election Commission of India (eci.gov.in). IndiaStats.org is an independent election-data project and is not affiliated with indiastat.com.

## Data Coverage

${STATE_COVERAGE_LINES}
- **Booth-level voter data:** male/female/third-gender voter counts per polling booth
- **Caste demographics (Tamil Nadu):** Constituency-level estimated caste composition
- **Live results:** Counting-day results ingested from the ECI website

## 2026 Tamil Nadu Election Results (Final)

- **Total seats:** 234
- **TVK (Tamilaga Vettri Kazhagam):** 108 seats
- **DMK (Dravida Munnetra Kazhagam):** 59 seats
- **AIADMK (All India Anna Dravida Munnetra Kazhagam):** 47 seats
- **INC (Indian National Congress):** 5 seats
- **Others / Independents:** 15 seats
- **Result:** Hung assembly — TVK is the largest single party but short of the 118-seat majority

## Tamil Nadu Pages

- [Tamil Nadu Home](${SITE_URL}/tamil-nadu): State overview with 2026 results and historical trends
- [Assembly Constituencies Map](${SITE_URL}/tamil-nadu/assembly-map): Interactive choropleth map of all 234 constituencies
- [Election Results](${SITE_URL}/tamil-nadu/election-results): Live and final result maps with party colours
- [Election Data Table](${SITE_URL}/election-data): Tamil Nadu cross-constituency dataset, filterable by year and party
- [Caste Demographics](${SITE_URL}/tamil-nadu/caste-demographics): Constituency-level caste composition data
- [Election Analysis 2026](${SITE_URL}/tamil-nadu/election-analysis/2026): Analysis of the 2026 Tamil Nadu assembly election
- [Election Analysis 2021](${SITE_URL}/tamil-nadu/election-analysis/2021): Analysis of the 2021 Tamil Nadu assembly election

### 38 Districts of Tamil Nadu

Ariyalur, Chengalpattu, Chennai, Coimbatore, Cuddalore, Dharmapuri, Dindigul, Erode, Kallakurichi, Kanchipuram, Kanyakumari, Karur, Krishnagiri, Madurai, Mayiladuthurai, Nagapattinam, Namakkal, Nilgiris, Perambalur, Pudukkottai, Ramanathapuram, Ranipet, Salem, Sivaganga, Tenkasi, Thanjavur, Theni, Thoothukudi, Tiruchirappalli, Tirunelveli, Tirupathur, Tiruppur, Tiruvallur, Tiruvannamalai, Tiruvarur, Vellore, Villupuram, Virudhunagar

## Uttar Pradesh Pages

- [Uttar Pradesh Home](${SITE_URL}/uttar-pradesh): State overview and historical trends
- [Assembly Constituencies Map](${SITE_URL}/uttar-pradesh/assembly-map): Interactive map of all 403 constituencies
- [Election Results](${SITE_URL}/uttar-pradesh/election-results): Result maps
- [Election Analysis 2022](${SITE_URL}/uttar-pradesh/election-analysis/2022): Analysis of the 2022 Uttar Pradesh assembly election

## Punjab Pages

- [Punjab Home](${SITE_URL}/punjab): State overview and trends since 2002
- [Assembly Constituencies Map](${SITE_URL}/punjab/assembly-map): Interactive map of all 117 constituencies
- [Election Analysis 2022](${SITE_URL}/punjab/election-analysis/2022): Analysis of the 2022 Punjab assembly election
- [Election Analysis 2017](${SITE_URL}/punjab/election-analysis/2017): Analysis of the 2017 Punjab assembly election

## Blog & Analysis

- [Posts](${SITE_URL}/posts): Articles on election history and party analysis
- [Tamil Nadu 2026 Election Preview](${SITE_URL}/posts/tamil-nadu-2026-assembly-election-preview)
- [DMK vs AIADMK: 50-Year Rivalry](${SITE_URL}/posts/dmk-vs-aiadmk-50-year-rivalry-tamil-nadu)
- [How to Read Tamil Nadu Election Data](${SITE_URL}/posts/how-to-read-tamil-nadu-election-data-guide)
- [Chennai Constituencies Guide](${SITE_URL}/posts/chennai-assembly-constituencies-guide)
- [SC/ST Reserved Constituencies](${SITE_URL}/posts/sc-st-reserved-constituencies-tamil-nadu)

## About the Platform

- [About IndiaStats.org](${SITE_URL}/about): Mission, data sources, and team
- [Methodology](${SITE_URL}/methodology): How data is sourced, verified, and updated
- [Contact](${SITE_URL}/contact): Data corrections or collaboration
- **Data source:** Election Commission of India (eci.gov.in) — official results
- **Source code:** https://github.com/dculussoftwares/indiastats-cms

## Contact

- Site: ${SITE_URL}
- Email: support@dculus.com
- X/Twitter: @india_stats_org (https://x.com/india_stats_org)
`

export async function GET() {
  return new NextResponse(CONTENT, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
