# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
pnpm dev                # Dev server on http://localhost:3010
pnpm dev:prod           # Clean build + start (local production test)
pnpm build              # Production build (output: standalone for Docker)
pnpm lint               # ESLint
pnpm lint:fix           # ESLint with auto-fix
pnpm generate:types     # Regenerate PayloadCMS types → src/payload-types.ts
pnpm typecheck          # tsc --noEmit
pnpm test:unit          # Vitest unit tests (src/**/*.test.ts, no DB)
pnpm test:int           # Vitest unit + integration tests
pnpm test:e2e           # Playwright end-to-end tests
pnpm test:smoke         # Playwright smoke tests only (fast subset)
pnpm test               # Run both int + e2e
pnpm eci:push           # Scrape ECI website and push live election results to DB
```

Run a single integration test: `pnpm exec vitest run --config ./vitest.config.mts path/to/file.test.ts`

Remotion (video generation):
```bash
pnpm remotion:preview   # Open Remotion studio
pnpm remotion:render    # Render reel video → out/reel.mp4
pnpm remotion:thumbnail # Render thumbnail → out/thumbnail.png
```

## Architecture Overview

**PayloadCMS 3.x + Next.js 15** app serving Indian state election data (Tamil Nadu and Uttar Pradesh) (assemblies, districts, booths, election history). Image built here and pushed to GHCR; deployed to Azure Container Apps from the private dculus-infra repo.

### Key Architectural Patterns

1. **State-scoped routing**: All election pages live under `[stateSlug]/` (e.g., `/tamil-nadu/assembly/...`). The `[stateSlug]/layout.tsx` validates the slug via `src/config/states/` registry and wraps children in `<StateProvider>`. Registered states: Tamil Nadu (`TN`) and Uttar Pradesh (`UP`).

2. **State configuration system** (`src/config/states/`): Each state has a `StateConfig` defining party colors, blocs, leader images, GeoJSON map path, and election years. New states are added by creating a config file and registering it in `src/config/states/index.ts`.

3. **Client/Server page split**: Pages follow the pattern of a server component (`page.tsx`) that fetches data via Payload Local API, passing it to a `*Client.tsx` component for interactivity (e.g., `AssemblyPageClient.tsx`, `HomePageClient.tsx`).

4. **PayloadCMS collections** (`src/collections/`): 17 collections registered in `src/payload.config.ts`. Election data collections (Assemblies, Districts, Booths, ElectionHistory, ElectionPredictions, LiveElectionResults) are read-only public. `LiveElectionResults` also allows bearer-token writes via `CRON_SECRET` for the ECI push script. CMS collections (Pages, Posts, Media) use Payload's admin panel with live preview. Globals: `Header`, `Footer`, `SiteSettings`.

5. **Plugins** (`src/plugins/index.ts`): SEO, redirects, nested docs, form builder, search (Posts only), Cloudflare R2 media storage (active when `R2_BUCKET` is set) and a legacy Azure Blob fallback (active when `AZURE_STORAGE_CONNECTION_STRING` is set).

6. **Analytics** (`src/analytics/`): Standardized event system supporting PostHog, Mixpanel, Clarity, GA4, and self-hosted OpenPanel (`src/analytics/providers/openpanel.ts`, first-party `/_e` path, enabled by `NEXT_PUBLIC_OPENPANEL_CLIENT_ID`). Import from `@/analytics`. Uses `events.{namespace}.{action}()` pattern with `setPageContext()` per page. All event/property names are snake_case. `src/analytics/route.ts` (`classifyRoute`) adds `page_type`, `content_group`, `state_slug` and entity ids from the URL to every event; `AnalyticsTracker` (mounted in `src/providers/index.tsx`) sends page_viewed, scroll_depth, page_engaged, page_engagement, content_read, file_downloaded, error_occurred and web_vital. Pass `{ openPanelOnly: true }` to `track()` for high-volume events.

7. **Path alias**: `@/*` maps to `src/*` (tsconfig paths). Payload config accessed via `@payload-config`.

### Frontend Route Structure

```
/                                                    # Landing/redirect
/[stateSlug]/                                        # State home (e.g., /tamil-nadu)
/[stateSlug]/assembly/[districtSlug]/[assemblySlug]  # Assembly detail
/[stateSlug]/assembly/.../booths                     # Booth listing
/[stateSlug]/district/[districtSlug]                 # District detail
/[stateSlug]/assembly-map                            # Interactive map (Leaflet)
/[stateSlug]/caste-demographics                      # Caste census data
/[stateSlug]/dashboard                               # Dashboard view
/[stateSlug]/election-analysis/[year]                # Election analysis by year
/[stateSlug]/election-predictions/[predictorId]      # Predictor-specific predictions
/[stateSlug]/election-results                        # Live/final results map
/election-data                                       # Cross-state election data table
/posts/, /pages/, /search, /privacy-policy           # CMS content
/(x-card)/x-card/[assemblyId]                        # Social share card preview (standalone, no Header/Footer)
```

**URL migration**: The middleware (`src/middleware.ts`) intercepts old ID-based URLs (e.g., `/tamil-nadu/assembly/dt1/ac008`) and 301-redirects to slug-based URLs (`/tamil-nadu/assembly/tiruvallur/ambattur`). Mappings are fetched once from `/api/slug-mappings` and cached in memory.

### Infrastructure

- **Deployment**: this repo only builds/pushes the Docker image (`.github/workflows/terraform-deploy.yml`). Hosting, DNS, database and secrets are Terraform in the private `dculus-infra` repo; the deployed image tag is set in its `deploy/indiastats.yaml`.
- **Media storage**: Cloudflare R2 via `@payloadcms/storage-s3` (`R2_*` env vars); Azure Blob adapter kept only as a legacy fallback
- **Database**: PostgreSQL on the shared Azure server (`DATABASE_URI`)

## Database Schema

### Data Relationships
```
Districts (38)
  └── Assemblies (234)
        ├── Booths (~45k)
        ├── ElectionHistory (~15.7k candidate records)
        ├── ElectionPredictions (per candidate per predictor)
        └── LiveElectionResults (counting-day live data, one record per assembly per year)
```

Additional collections: `States`, `Zones`, `Alliances`, `CasteCensus`, `Predictors`

### Key Data Conventions

- **Bilingual names**: Stored as "Tamil / English" (e.g., "சென்னை / CHENNAI")
- **Assembly IDs**: Format `ac001`–`ac234`; District IDs: `dt1`–`dt38`
- **Election history**: One record per candidate per election year. Query by `assemblyId` + `electionYear`, sort by `candidateVotes` DESC to get results.
- **Voters JSON**: Contains `{ male, female, trans, total, isReservedAc }` for SC/ST reserved constituency flag
- **Elected MLAs**: JSON array in assemblies with historical MLA + party data

### API Access

PayloadCMS REST API on all collections:
```
GET /api/assemblies?where[districtName][contains]=Chennai
GET /api/election-history?where[assemblyId][equals]=ac001&where[electionYear][equals]=2021
GET /api/booths?where[assemblyId][equals]=ac001
```

## Live Election Counting Workflow

For counting day (e.g., 2026 election):

`eci:push` only **updates** existing `live-election-results` rows (it skips constituencies with no row for the year). Before counting day, create one row per assembly for the new year — via the Payload admin or an authenticated `POST /api/live-election-results`. The old seed script for this was removed.

```bash
# On counting day: scrape ECI website (bypasses Akamai WAF via Playwright) + push to DB
pnpm eci:push                   # defaults to current year
pnpm eci:push --year=2026       # explicit year
```

`eci:push` writes directly to PostgreSQL (needs `DATABASE_URI` and `pnpm exec playwright install chromium`). `LiveElectionResults` API writes bypass Payload auth if the request carries `Authorization: Bearer <CRON_SECRET>`.

## Data Scripts

Original data was migrated from Supabase; those one-off migration and live-results seed scripts have been removed. Current scripts in `scripts/` (run with `pnpm exec tsx`) include `seed-up-data.mts`, `seed-up-election-history.mts`, `import-election-predictions.mts`, `seed-blog-posts.mts`, `generate-routing-map.ts` and `push-db-schema.ts`.

## Design Principles — BBC News Style

The frontend follows a **BBC News-inspired design language**: clarity, minimalism, professionalism.

### Core Rules

- **Accent color**: `#BB1919` / `red-600` — used for borders, badges, indicators
- **Section headers**: Always use red left border: `border-l-4 border-red-600 pl-3`
- **Cards**: Minimal borders (`border border-border`), small radius (`rounded`), white bg, no heavy shadows
- **Typography**: Headlines `text-2xl`–`text-3xl font-bold`, labels `uppercase tracking-wide text-xs`
- **Icons**: Default `text-gray-500`; accent contexts use `text-red-600` with `bg-red-50`
- **Charts** (Recharts): Rounded bar tops, horizontal-only grid, no axis lines, circular legends, white tooltip with red header
- **Header**: `sticky top-0 z-50`, red top border (`border-t-4 border-red-600`), white bg with shadow

### Don'ts

- No heavy shadows or gradients on cards
- No colorful icon backgrounds (use gray)
- No large border-radius (keep minimal)
- No neumorphic or glassmorphism effects

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- Use the graph only when it helps: broad questions about architecture, dependencies, or how parts of the app connect. For simple lookups (finding a function or file, a small known change), search and read files directly; no graph query is needed.
- When using the graph, run `graphify query "<question>"` for a scoped subgraph, `graphify path "<A>" "<B>"` for relationships, `graphify explain "<concept>"` for focused concepts, or `graphify section "<heading>"` to print the text under a Markdown heading. Check important findings against the source, since the graph can be out of date.
- Graph reminders from hooks are suggestions; the rules above decide whether to use the graph.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
