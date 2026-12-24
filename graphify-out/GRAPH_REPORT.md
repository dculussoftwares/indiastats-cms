# Graph Report - indiastats-cms  (2026-12-24)

## Corpus Check
- 532 files · ~1,022,843 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 33 file(s) not represented in the graph (top: (none) 7, .jsonld 6, .err 6)

## Summary
- 3111 nodes · 7615 edges · 168 communities (150 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 117 edges (avg confidence: 0.87)
- Token cost: 310,324 input · 0 output

## Graph Freshness
- Built from commit: `0bc3ba4f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- analytics/index.ts
- MapInner.tsx
- [assemblySlug]/page.tsx
- Payload Generated Types
- electionPredictions.ts
- Runtime Package Dependencies
- payload.config.ts
- Dev Package Dependencies
- VotesSharesChart/index.tsx
- [pageSlug]/page.tsx
- XCardPreview.tsx
- Header/Component.client.tsx
- TwitterCardModal/index.tsx
- AdSense Import Workflow
- openpanel.ts
- [pageNumber]/page.tsx
- AssemblyMap/index.tsx
- Label
- events/index.ts
- next
- cn
- states/index.ts
- CMS Seed Data
- Analytics Events Reference
- Rich Text and Links
- Multi-State Design Specs
- JsonLd.tsx
- Link/index.tsx
- Batch Blog Seeding
- Wikipedia Scraper Agents
- [districtSlug]/page.tsx
- Docker Build Workflow Steps
- getCurrentUTM
- apiCache.ts
- [assemblyId]/route.tsx
- TypeScript Config
- Legacy Deploy Workflow
- select.tsx
- 8. Category findings
- Wiki Flow State Models
- Docker Compose Services
- Payload Plugins
- Wikitext Parsing
- ElectionPredictionMap/index.tsx
- Package Scripts
- [assemblyId]/route.ts
- dotenv
- eci-push.mts
- Media Components and Heroes
- clarityTracking.ts
- AdSense to OpenPanel Script
- link.ts
- components/CommandPalette/index.tsx
- Pages/index.ts
- push-db-schema.ts
- shadcn Components Config
- seed-up-data.mts
- [acNo]/page.tsx
- next.config.js
- CLAUDE.md Project Guide
- Wiki Flow Orchestration
- SEO Blog Expansion Plan
- Footer/config.ts
- @payloadcms/plugin-nested-docs
- (frontend)/layout.tsx
- [assemblySlug]/page.tsx
- Wikidata Queries
- Schema Migration Job
- Deploy Workflow Steps
- AdSense OAuth Script
- next
- HeaderTheme/index.tsx
- layout.ts
- extract_2017.py
- Deploy Job Permissions
- [slug]/page.tsx
- pagination.tsx
- Build and Push Job
- Multi-State Implementation Fix Summary
- DashboardClient.tsx
- ci.yml
- Uttar Pradesh Data Availability Report
- Remotion Reel Video
- node_modules_types_react_index_d
- load-up-test-db.mts
- main
- Client Analytics SDKs
- Tailwind Config
- Analytics Standardization - Implementation Complete ✅
- Election Prediction Page
- extract_2012.py
- Deploy Environment Variables
- (payload)/layout.tsx
- Workflow Change Detection
- Findings
- Database Baseline Migration
- Issues
- Prettier Config
- booths/page.tsx
- Update Predictor API
- MapInner.tsx
- X Daily Post - Sequential Template Implementation
- fetch()
- engines
- dev.sh
- environment.d.ts
- postcss.config.js
- constituency-wiki-flow
- Hex Key Text File (6dee7159...)
- Analytics Events Reference
- Election Predictions Implementation
- track
- import-predictions/route.ts
- TwitterCardModal/index.tsx
- tracker.ts
- ImportPredictions/index.tsx
- getStateBySlug
- election-results/page.tsx
- importMap.js
- build_seat_map.py
- lucide-react
- RichText/index.tsx
- import-election-predictions.mts
- Request for the missing 2002 Uttar Pradesh result page (seat 403)
- main
- Findings
- seed-up-election-history.mts
- vitest
- PayloadRedirects/index.tsx
- Copy, code patches and off-site edits
- seed-up-election-history-historical.mts
- SXO Analysis - indiastats.org (2026-12-09)
- ThemeSelector/index.tsx
- Media.ts
- IndiaStats.org SEO Audit 2026
- Semantic Cluster / Keyword Audit - indiastats.org
- GEO / AI Search Readiness - indiastats.org (2026-12-09)
- Technical SEO findings: indiastats.org (2026-12-09)
- push-db-schema.ts
- node_modules_types_react_index_d_useref
- State Configuration System (StateConfig registry)
- Schema.org audit - indiastats.org (2026-12-09)
- scrape-with-playwright.ts
- Input
- CrewAI ConstituencyFlow Pipeline
- excelExport.ts
- computeElectionAnalysis
- StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels)
- fix-authors-schema.mts
- election-insights/route.ts
- election-results/route.ts
- parse_summaries
- Content Quality / E-E-A-T audit: indiastats.org (2026-12-09)
- Performance / Core Web Vitals - indiastats.org (lab, 2026-12-09)
- parse_summaries
- staticData.ts
- migrate-schema
- Action Plan: indiastats.org (audit 2026-12-09)
- Backlinks findings (Tier 0: Common Crawl + verify crawler; Moz/Bing/DataForSEO not configured)
- Visual / mobile audit (seo-visual)
- Fix kit — indiastats.org (audit 2026-12-09)
- CONTEXT.md
- mark-baseline-migration-applied.mts

## God Nodes (most connected - your core abstractions)
1. `next` - 124 edges
2. `payload` - 124 edges
3. `Card()` - 87 edges
4. `CardContent()` - 87 edges
5. `cn()` - 86 edges
6. `getPartyColor()` - 78 edges
7. `getServerSideURL()` - 61 edges
8. `lucide-react` - 58 edges
9. `trackClicked()` - 57 edges
10. `getPageContext()` - 48 edges

## Surprising Connections (you probably didn't know these)
- `2. ElectionInsightsPanel Component ✅` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_FIX_SUMMARY.md → src/components/providers/StateProvider.tsx
- `4. BoothsPageClient ✅` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_FIX_SUMMARY.md → src/components/providers/StateProvider.tsx
- `Root Cause` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_FIX_SUMMARY.md → src/components/providers/StateProvider.tsx
- `2. **ElectionInsightsPanel Component** ❌ MODERATE` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_ISSUES_ANALYSIS.md → src/components/providers/StateProvider.tsx
- `2. ElectionInsightsPanel Component ✅` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/VERIFICATION_REPORT.md → src/components/providers/StateProvider.tsx

## Import Cycles
- 2-file cycle: `src/blocks/Banner/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/Banner/Component.tsx`
- 2-file cycle: `src/blocks/CallToAction/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/CallToAction/Component.tsx`
- 2-file cycle: `src/blocks/MediaBlock/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/MediaBlock/Component.tsx`

## Hyperedges (group relationships)
- **Blog Batch 2 Publishing Pipeline** — docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_lexical_helpers, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_seed_script, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_pexels_script [EXTRACTED 1.00]
- **New State Onboarding (config, assets, data sourcing)** — docs_adding_new_state_state_config_file, docs_adding_new_state_geojson_map, docs_adding_new_state_statecode_partitioning, data_scraper_readme_agent_pipeline, docs_superpowers_plans_2026_06_02_remove_hardcoded_data_single_source_of_truth [INFERRED 0.75]
- **Config-Driven Multi-State Rollout** — docs_superpowers_specs_2026_06_02_remove_hardcoded_data_design_stateconfig, docs_uttar_pradesh_data_requirements_up_state_config, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_browse_by_state, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_bloc_cards [INFERRED 0.85]

## Communities (168 total, 18 thin omitted)

### Community 0 - "analytics/index.ts"
Cohesion: 0.17
Nodes (21): BUTTON_NAMES, ButtonName, CONTENT_TYPES, ContentType, ERROR_SEVERITY, ERROR_TYPES, ErrorSeverity, ErrorType (+13 more)

### Community 1 - "MapInner.tsx"
Cohesion: 0.10
Nodes (63): GET(), getElectionAnalysis, ClosestMarginByPartyCard(), ContestIntensityCard(), DistrictDominanceCard(), DepositGauge(), LostDepositsCard(), PluralityWinnersCard() (+55 more)

### Community 2 - "[assemblySlug]/page.tsx"
Cohesion: 0.12
Nodes (22): AssemblyPage(), buildAssemblyDescription(), cleanBilingual(), generateMetadata(), _getAssemblyData(), getAssemblyData(), PageProps, revalidate (+14 more)

### Community 3 - "Payload Generated Types"
Cohesion: 0.03
Nodes (67): Alliance, AlliancesSelect, ArchiveBlockSelect, AssembliesSelect, Assembly, Auth, AuthorsSelect, Booth (+59 more)

### Community 4 - "electionPredictions.ts"
Cohesion: 0.10
Nodes (33): GET(), revalidate, GET(), getPredictionsSitemap, ElectionPredictionsListingPage(), generateMetadata(), getStatePredictors, latestForecastYear() (+25 more)

### Community 5 - "Runtime Package Dependencies"
Cohesion: 0.04
Nodes (57): dependencies, class-variance-authority@^0.7.0, cross-env@^7.0.3, geist@^1.3.0, graphql@^16.8.2, html-to-image@1.11.13, lucide-react@^0.378.0, @microsoft/clarity@1.0.2 (+49 more)

### Community 6 - "payload.config.ts"
Cohesion: 0.07
Nodes (22): payload, main(), Alliances, Assemblies, Booths, CasteCensus, Districts, ElectionHistory (+14 more)

### Community 7 - "Dev Package Dependencies"
Cohesion: 0.06
Nodes (47): description, devDependencies, autoprefixer@^10.4.19, copyfiles@^2.4.1, eslint@^9.16.0, eslint-config-next@15.4.7, @eslint/eslintrc@^3.2.0, jsdom@26.1.0 (+39 more)

### Community 8 - "VotesSharesChart/index.tsx"
Cohesion: 0.25
Nodes (7): VotesSharesChart, Candidate, CustomTooltip(), ElectionYear, FALLBACK_COLORS, VotesSharesChart(), VotesSharesChartProps

### Community 9 - "[pageSlug]/page.tsx"
Cohesion: 0.13
Nodes (19): Args, PageClient(), dynamic, generateMetadata(), Page(), queryPageBySlug, RenderBlocks(), AdminBar() (+11 more)

### Community 10 - "XCardPreview.tsx"
Cohesion: 0.14
Nodes (65): generateStaticParams(), Badge(), BlocSection(), cardBase, CardData, CASTE_COLORS, CasteSection(), cleanName() (+57 more)

### Community 11 - "Header/Component.client.tsx"
Cohesion: 0.18
Nodes (14): clsx@^2.1.1, clsx, Logo(), Props, HeaderClient(), HeaderClientProps, Header(), HeaderNav() (+6 more)

### Community 12 - "TwitterCardModal/index.tsx"
Cohesion: 0.24
Nodes (10): QuickViewContent, TwitterCardModal(), TwitterCardModalProps, AssemblyData, DialogContent, DialogDescription, DialogFooter(), DialogHeader() (+2 more)

### Community 13 - "AdSense Import Workflow"
Cohesion: 0.04
Nodes (44): concurrency, cancel-in-progress, group, description, required, type, ADSENSE_ACCOUNT, ADSENSE_IMPORT_START_DATE (+36 more)

### Community 14 - "openpanel.ts"
Cohesion: 0.16
Nodes (14): getOp(), isOpenPanelEnabled(), OPENPANEL_API_URL, OPENPANEL_CLIENT_ID, OPENPANEL_DNT_FILTER, OPENPANEL_OPTIONS, OPENPANEL_SCRIPT_URL, openPanelAllowed() (+6 more)

### Community 15 - "[pageNumber]/page.tsx"
Cohesion: 0.11
Nodes (24): PageClient(), Page(), Args, PageClient(), generateMetadata(), Page(), revalidate, revalidate (+16 more)

### Community 16 - "AssemblyMap/index.tsx"
Cohesion: 0.11
Nodes (23): AssemblyMap(), getAssemblyId(), onEachFeature(), styleFeature(), AssemblyMapProps, CASTE_COLORS, CasteDataMap, getAllianceColor() (+15 more)

### Community 17 - "Label"
Cohesion: 0.23
Nodes (18): @payloadcms/plugin-form-builder, react-hook-form, Checkbox(), Country(), countryOptions, Email(), Error(), Message() (+10 more)

### Community 18 - "events/index.ts"
Cohesion: 0.25
Nodes (18): AssemblyComparedProperties, AssemblyViewedProperties, ButtonClickedProperties, ElectionYearSelectedProperties, ErrorOccurredProperties, EventHandler, EventProperties, LinkClickedProperties (+10 more)

### Community 19 - "next"
Cohesion: 0.08
Nodes (29): next-sitemap, baseUrl, metadata, baseUrl, metadata, GET(), getAssembliesSitemap, GET() (+21 more)

### Community 20 - "cn"
Cohesion: 0.11
Nodes (29): ElectionDataPage(), metadata, metadata, XCardLayout(), AssemblyElectionData, CandidateData, columnHelper, ElectionDataTable() (+21 more)

### Community 21 - "states/index.ts"
Cohesion: 0.12
Nodes (19): HomePageClientProps, baseUrl, metadata, MethodologyPage(), AssemblyMapPage(), generateMetadata(), getCasteData(), getMapStats() (+11 more)

### Community 22 - "CMS Seed Data"
Cohesion: 0.11
Nodes (19): maxDuration, POST(), contactForm, contact(), ContactArgs, home(), HomeArgs, image1 (+11 more)

### Community 23 - "Analytics Events Reference"
Cohesion: 0.12
Nodes (14): Analytics Events Reference, Assembly Interactions, Common Properties (all `trackClicked` calls), Common Properties (all `trackViewed` calls), Content Views, Examples, Page Views, Search Interactions (+6 more)

### Community 24 - "Rich Text and Links"
Cohesion: 0.12
Nodes (29): BannerBlock(), Props, CallToActionBlock(), CodeBlock(), ContentBlock(), FormBlock(), FormBlockType, fields (+21 more)

### Community 25 - "Multi-State Design Specs"
Cohesion: 0.08
Nodes (25): Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation), formatNumber Shared Utility (Indian compact notation), getEnglishName Bilingual Name Utility, getServerSideURL Replaces Inline baseUrl, Phase 3 Performance (OG asset caching, Cache-Control, DB-level filtering), Codebase Cleanup Implementation Plan, Skeleton and SectionAccent UI Primitives, [stateSlug] error.tsx and loading.tsx Resilience (+17 more)

### Community 26 - "JsonLd.tsx"
Cohesion: 0.13
Nodes (20): AboutPage(), baseUrl, formatNumber(), getStats(), metadata, STATE_COVERAGE_LINES, AboutPageJsonLd(), BreadcrumbItem (+12 more)

### Community 27 - "Link/index.tsx"
Cohesion: 0.05
Nodes (51): class-variance-authority, recharts, GenderChart, PastWinningHistories, AllianceData, Assembly, CasteData, DistrictData (+43 more)

### Community 28 - "Batch Blog Seeding"
Cohesion: 0.16
Nodes (19): BlogPostSeed, bulletList(), heading(), LexicalNode, listItem(), paragraph(), richText(), text() (+11 more)

### Community 29 - "Wikipedia Scraper Agents"
Cohesion: 0.14
Nodes (7): make_detail_agent(), make_list_agent(), fetch_one(), fetch_wikipedia_wikitext(), fetch_wikitext(), search_and_fetch_wikipedia(), search_wikipedia_title()

### Community 30 - "[districtSlug]/page.tsx"
Cohesion: 0.20
Nodes (13): DistrictPage(), _getDistrictData(), getDistrictData(), PageProps, revalidate, escapeRegExp(), formatDate(), getPublishedPosts (+5 more)

### Community 31 - "Docker Build Workflow Steps"
Cohesion: 0.09
Nodes (23): with, build-args, cache-from, cache-to, context, filters, ignore-versions, images (+15 more)

### Community 32 - "getCurrentUTM"
Cohesion: 0.05
Nodes (37): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Backend Verification ✅, API Calls with stateCode ✅, Backward Compatibility ✅, Code Verification ✅ (+29 more)

### Community 33 - "apiCache.ts"
Cohesion: 0.13
Nodes (15): GET(), getAlliances, GET(), getBooths, CasteDataResult, GET(), getCasteData, GET() (+7 more)

### Community 34 - "[assemblyId]/route.tsx"
Cohesion: 0.07
Nodes (26): compat, __dirname, eslintConfig, __filename, generateRoutingMap(), stateCodeToSlug(), _fontBold, _fontRegular (+18 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+14 more)

### Community 36 - "Legacy Deploy Workflow"
Cohesion: 0.09
Nodes (21): environment, name, runs-on, steps, GH_TOKEN, VERSION, version, jobs (+13 more)

### Community 37 - "select.tsx"
Cohesion: 0.12
Nodes (13): appClient, args, assemblyId, assemblyIdx, __dirname, DISTRICT_MAP, districtId, dryRun (+5 more)

### Community 38 - "8. Category findings"
Cohesion: 0.11
Nodes (18): 1. Executive verdict, 2. Coverage and data limitations, 3. Weighted score breakdown, 4. Keyword opportunities and questions, 5. Competitor snapshot, 6. AI and agent readiness, 7. Top copy-paste fixes, 8. Category findings (+10 more)

### Community 39 - "Wiki Flow State Models"
Cohesion: 0.14
Nodes (5): _parse_constituency_data(), ConstituencyRecord, ElectionResult, WikidataItem, WikiFlowState

### Community 40 - "Docker Compose Services"
Cohesion: 0.10
Nodes (20): driver, command, image, logging, ports, volumes, command, depends_on (+12 more)

### Community 41 - "Payload Plugins"
Cohesion: 0.17
Nodes (9): @payloadcms/plugin-search@3.68.4, @payloadcms/plugin-seo@3.68.4, @payloadcms/plugin-search, @payloadcms/plugin-seo, revalidateRedirects(), generateURL(), plugins, beforeSyncWithSearch() (+1 more)

### Community 42 - "Wikitext Parsing"
Cohesion: 0.16
Nodes (8): _clean(), extract_election_years_from_text(), extract_links(), extract_plain_text(), parse_constituency_infobox(), parse_constituency_list_table(), parse_infobox(), parse_wikitable_rows()

### Community 43 - "ElectionPredictionMap/index.tsx"
Cohesion: 0.05
Nodes (69): leaflet@1.9.4, react-leaflet@5.0.0, leaflet, react-leaflet, ElectionPredictionMap(), toggleHighlight(), ElectionPredictionMapProps, ForecastBar() (+61 more)

### Community 44 - "Package Scripts"
Cohesion: 0.09
Nodes (22): scripts, build, dev, dev:next, dev:prod, eci:push, generate:importmap, generate:types (+14 more)

### Community 45 - "[assemblyId]/route.ts"
Cohesion: 0.21
Nodes (11): buildAssemblyInfo(), GET(), getAssemblyInfo, buildBooth(), GET(), getBooth, RouteParams, buildMapStats() (+3 more)

### Community 46 - "dotenv"
Cohesion: 0.25
Nodes (11): AssemblyElectionData, buildElectionDataTable(), CandidateData, ElectionDataTableResponse, GET(), getElectionDataTable, getElectionYears, knownCount() (+3 more)

### Community 47 - "eci-push.mts"
Cohesion: 0.09
Nodes (19): pg@8.16.3, pg, BASE_URL, Candidate, ConstResult, ELECTION_YEAR, EXTRA_PARTY_NAMES, LOCAL_DB (+11 more)

### Community 48 - "Media Components and Heroes"
Cohesion: 0.22
Nodes (7): ImageMedia(), Props, VideoMedia(), cssVariables, image3, Media, getMediaUrl()

### Community 49 - "clarityTracking.ts"
Cohesion: 0.27
Nodes (7): ImportPredictions(), ParsedFile, PredictorOption, BeforeDashboard(), SeedButton(), SuccessMessage(), ImportPredictionsResult

### Community 50 - "AdSense to OpenPanel Script"
Cohesion: 0.17
Nodes (14): args, catchUp, dateArg, dates, env(), github(), importDay(), loadState() (+6 more)

### Community 51 - "link.ts"
Cohesion: 0.12
Nodes (18): Archive, CallToAction, columnFields, Content, FormBlock, revalidateDelete(), revalidatePage(), Pages (+10 more)

### Community 52 - "components/CommandPalette/index.tsx"
Cohesion: 0.16
Nodes (15): Common Properties (all `trackImpression` calls), `trackImpression`, ImpressionEvent, trackImpression(), addRecentSearch(), categoryConfig, clearRecentSearches(), CommandPalette() (+7 more)

### Community 53 - "Pages/index.ts"
Cohesion: 0.14
Nodes (13): @payloadcms/richtext-lexical, authenticatedOrPublished(), Banner, Code, MediaBlock, populateAuthors(), revalidateDelete(), revalidatePost() (+5 more)

### Community 55 - "shadcn Components Config"
Cohesion: 0.14
Nodes (13): aliases, components, utils, rsc, $schema, style, tailwind, baseColor (+5 more)

### Community 56 - "seed-up-data.mts"
Cohesion: 0.19
Nodes (10): ALLIANCES, __dirname, DISTRICT_RENAME, DISTRICT_ZONE, getZoneId(), getZoneName(), main(), normalizeDistrictName() (+2 more)

### Community 57 - "[acNo]/page.tsx"
Cohesion: 0.16
Nodes (20): dynamicParams, FormerSeatPage(), generateMetadata(), Props, resolve(), revalidate, fmt(), FormerSeatView() (+12 more)

### Community 58 - "next.config.js"
Cohesion: 0.06
Nodes (32): 1. **Assembly Detail Page** ✅, 1. **AssemblyMap Component** ❌ CRITICAL, 2. **Dashboard Page** ✅, 2. **ElectionInsightsPanel Component** ❌ MODERATE, 3. **CasteDemographicsClient** ❌ MODERATE, 3. **District Page** ✅, 4. **BoothsPageClient** ❌ MODERATE, 5. **BoothPageClient** ❌ LOW (Likely OK) (+24 more)

### Community 59 - "CLAUDE.md Project Guide"
Cohesion: 0.18
Nodes (10): AGENTS.md Agent Operating Notes, Verification Gotchas (no typecheck script, lint ignored in build, e2e port mismatch), Election Database Schema, CLAUDE.md Project Guide, Live Election Counting Workflow, PayloadCMS Collections, Slug Redirect Middleware, Supabase Data Migration (+2 more)

### Community 61 - "SEO Blog Expansion Plan"
Cohesion: 0.17
Nodes (11): Shared Lexical richText Helpers and BlogPostSeed, Pexels Hero Image Script, TN + UP SEO Blog Post Expansion Implementation Plan, seed-blog-posts-batch2 Seed Script, TN + UP SEO Blog Post Expansion Design, 2026 Tamil Nadu Result: TVK 108 Seats, Short of 118 Majority, ads.txt Google AdSense Seller Authorization, llms.txt IndiaStats.org Overview (+3 more)

### Community 62 - "Footer/config.ts"
Cohesion: 0.06
Nodes (31): After ✅, After ✅, After ✅, After ✅, After ✅, After Fix ✅, AssemblyMap - Election Results API Call, AssemblyMap - Election Year Dropdown (+23 more)

### Community 63 - "@payloadcms/plugin-nested-docs"
Cohesion: 0.21
Nodes (7): TARGET_SLUGS, bulletList(), heading(), LexicalNode, listItem(), posts, text()

### Community 64 - "(frontend)/layout.tsx"
Cohesion: 0.18
Nodes (13): metadata, RootLayout(), generateMetadata(), OrganizationJsonLd(), WebsiteJsonLd(), CASTE_DEMOGRAPHICS_STATES, Footer(), FooterLink (+5 more)

### Community 65 - "[assemblySlug]/page.tsx"
Cohesion: 0.22
Nodes (3): importMap, Args, Args

### Community 66 - "Wikidata Queries"
Cohesion: 0.27
Nodes (3): query_constituencies(), _title_to_name(), start

### Community 67 - "Schema Migration Job"
Cohesion: 0.18
Nodes (10): env, IMAGE_NAME, REGISTRY, jobs, name, on, push, workflow_dispatch (+2 more)

### Community 68 - "Deploy Workflow Steps"
Cohesion: 0.27
Nodes (11): steps, steps, steps, steps, continue-on-error, id, name, run (+3 more)

### Community 69 - "AdSense OAuth Script"
Cohesion: 0.18
Nodes (7): client, code, openPanel, { refresh_token: refreshToken }, server, state, verifier

### Community 70 - "next"
Cohesion: 0.20
Nodes (9): next, dynamicParams, FormerConstituenciesPage(), generateMetadata(), Props, resolve(), revalidate, FormerSeatRow (+1 more)

### Community 71 - "HeaderTheme/index.tsx"
Cohesion: 0.10
Nodes (23): ClarityProvider(), CommandPaletteContext, CommandPaletteContextType, CommandPaletteProvider(), GTMProvider(), ContextType, HeaderThemeContext, HeaderThemeProvider() (+15 more)

### Community 72 - "layout.ts"
Cohesion: 0.10
Nodes (26): VoteTransferChartProps, AlluvialNode, buildItems(), buildVoteTransferLayout(), topParties(), Candidate, COL_W, ElectionYear (+18 more)

### Community 73 - "extract_2017.py"
Cohesion: 0.11
Nodes (14): clean_name(), integer(), main(), one(), stat(), norm(), parse_summary_pdf(), parse_summary_sheet() (+6 more)

### Community 74 - "Deploy Job Permissions"
Cohesion: 0.22
Nodes (9): if, name, needs, permissions, runs-on, deploy, permissions, contents (+1 more)

### Community 75 - "[slug]/page.tsx"
Cohesion: 0.15
Nodes (16): Args, PageClient(), PostAnalytics, generateMetadata(), Post(), queryPostBySlug, revalidate, AdSlot() (+8 more)

### Community 76 - "pagination.tsx"
Cohesion: 0.41
Nodes (10): Pagination(), buttonVariants, Pagination(), PaginationContent(), PaginationEllipsis(), PaginationItem(), PaginationLink(), PaginationLinkProps (+2 more)

### Community 77 - "Build and Push Job"
Cohesion: 0.22
Nodes (9): if, name, needs, outputs, runs-on, build-and-push, image_digest, image_tag (+1 more)

### Community 78 - "Multi-State Implementation Fix Summary"
Cohesion: 0.08
Nodes (25): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Layer Summary, Build Test, Changes Made, Components Not Requiring Changes ✅ (+17 more)

### Community 79 - "DashboardClient.tsx"
Cohesion: 0.13
Nodes (26): html-to-image, trackClicked(), getPageContext(), handleAssemblySearch(), handleDistrictSelect(), handleAssemblySelect(), handleDirectAssemblySelect(), handleSearchClick() (+18 more)

### Community 80 - "ci.yml"
Cohesion: 0.08
Nodes (25): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+17 more)

### Community 81 - "Uttar Pradesh Data Availability Report"
Cohesion: 0.08
Nodes (24): API Limit Fix, API Response Examples, Commits, Compare Mode, Conclusion ✅, Config Updates ✅, Data Verification ✅, Database Records (+16 more)

### Community 82 - "Remotion Reel Video"
Cohesion: 0.28
Nodes (5): remotion@4.0.394, remotion, sampleData, ReelCard(), ReelCardProps

### Community 83 - "node_modules_types_react_index_d"
Cohesion: 0.05
Nodes (69): PAGE_NAMES, trackViewed(), setPageContext(), formatNumber(), HomePageClient(), StatCounter(), useAnimatedCounter(), NotFound() (+61 more)

### Community 84 - "load-up-test-db.mts"
Cohesion: 0.12
Nodes (22): assemblies, blankedPolled, constituencies, CURRENT_BOUNDARY_YEARS, districtByName, districtNames, districtOfSeat, districts (+14 more)

### Community 85 - "main"
Cohesion: 0.16
Nodes (9): _after(), find_file(), integer(), main(), result(), stat(), norm(), seat_rows() (+1 more)

### Community 86 - "Client Analytics SDKs"
Cohesion: 0.29
Nodes (4): mixpanel-browser@2.73.0, posthog-js@1.367.0, mixpanel-browser, posthog-js

### Community 87 - "Tailwind Config"
Cohesion: 0.29
Nodes (5): tailwindcss-animate@^1.0.7, @tailwindcss/typography@^0.5.13, tailwindcss-animate, @tailwindcss/typography, config

### Community 88 - "Analytics Standardization - Implementation Complete ✅"
Cohesion: 0.09
Nodes (21): 1. Core Analytics Module (`src/analytics/`), 2. 27 Standardized Events, 3. Comprehensive Documentation, Analytics Standardization - Implementation Complete ✅, Backward Compatibility, Benefits, Executive Summary, File Structure (+13 more)

### Community 89 - "Election Prediction Page"
Cohesion: 0.10
Nodes (20): 1. Winner, 2. Heat, 3. Type, Constituency search, Current Design Direction, Current Limitations, Current Summary Metrics, Data Flow (+12 more)

### Community 90 - "extract_2012.py"
Cohesion: 0.12
Nodes (11): parse_detailed(), main(), parse_detailed(), parse_winners(), main(), norm(), parse_detailed(), parse_winners() (+3 more)

### Community 91 - "Deploy Environment Variables"
Cohesion: 0.33
Nodes (6): DATABASE_URI, GH_TOKEN, NEXT_PUBLIC_SERVER_URL, PAYLOAD_SECRET, SHA, env

### Community 92 - "(payload)/layout.tsx"
Cohesion: 0.27
Nodes (7): @payloadcms/storage-azure@3.68.4, @payloadcms/ui@3.68.4, @payloadcms/storage-azure, @payloadcms/ui, BeforeLogin(), RowLabel(), RowLabel()

### Community 93 - "Workflow Change Detection"
Cohesion: 0.40
Nodes (5): name, outputs, runs-on, changes, app

### Community 94 - "Findings"
Cohesion: 0.13
Nodes (14): Access policy (robots.txt), Agent-readiness audit: https://indiastats.org/ (2026-12-09), Agent-UX heuristic (separate from Lighthouse): 100/100, status complete, Cloudflare treatment of agent UAs, Findings, Lighthouse Agentic Browsing, P1 / Medium: Public Payload REST API (/api/*) is open to agents, contradicting robots and llms.txt, P1 / Medium: robots.txt named AI groups bypass the /api/ and /admin/ Disallow (+6 more)

### Community 96 - "Issues"
Cohesion: 0.13
Nodes (14): By page type (from page-dimension rows), Google SEO data (GSC) - indiastats.org, High - CTR gap on pages already ranking in top 10, High - Legacy ID-based URLs still receive impressions and are still linked internally, Issues, Low - Sitemap, Low - Zero brand demand, Medium - Impression/position decline since mid-Oct (+6 more)

### Community 97 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 98 - "booths/page.tsx"
Cohesion: 0.14
Nodes (28): BoothPageClient(), BoothPageClientProps, BoothPage(), generateMetadata(), loadBooth(), Props, shortAddress(), BoothsPageClientProps (+20 more)

### Community 99 - "Update Predictor API"
Cohesion: 0.50
Nodes (4): maxDuration, normalizeImagePath(), POST(), UpdatePredictorBody

### Community 100 - "MapInner.tsx"
Cohesion: 0.12
Nodes (21): MostWinningPartiesCard, VoteTransferChart, ElectionResultsLoading(), StateLoading(), ElectionAnalysisMap, MapSkeleton(), acToId(), ConstituencyPopup() (+13 more)

### Community 101 - "X Daily Post - Sequential Template Implementation"
Cohesion: 0.13
Nodes (14): Automated Schedule (Can be enabled), Card URLs, Environment Variables, Example Posting Sequence, Future Enhancements, How It Works, Implementation Details, Overview (+6 more)

### Community 103 - "engines"
Cohesion: 0.67
Nodes (3): engines, node, pnpm

### Community 114 - "Analytics Events Reference"
Cohesion: 0.17
Nodes (6): @payloadcms/next@3.68.4, @payloadcms/next, GET, OPTIONS, POST, Args

### Community 115 - "Election Predictions Implementation"
Cohesion: 0.15
Nodes (12): Collection Design, Commands, Current Imported Dataset, `election-predictions`, Election Predictions Implementation, Files Added, Future Imports, Import Script (+4 more)

### Community 116 - "track"
Cohesion: 0.26
Nodes (11): AnalyticsTracker(), currentTheme(), deviceClass(), reportWebVital(), safeHost(), SCROLL_MILESTONES, scrollPercent(), WebVitalMetric (+3 more)

### Community 117 - "import-predictions/route.ts"
Cohesion: 0.33
Nodes (8): ImportRequestBody, maxDuration, POST(), importPredictions(), ImportPredictionsInput, normalizeImagePath(), normalizeText(), RawPredictionRecord

### Community 118 - "TwitterCardModal/index.tsx"
Cohesion: 0.21
Nodes (6): add_columns(), candidate_blocks(), candidate_rows(), main(), match(), number()

### Community 119 - "tracker.ts"
Cohesion: 0.09
Nodes (25): build(), classifyRoute(), ContentGroup, GROUP, PageType, RESERVED_TOP_LEVEL, RouteContext, safeDecode() (+17 more)

### Community 120 - "ImportPredictions/index.tsx"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 121 - "getStateBySlug"
Cohesion: 0.09
Nodes (27): CasteData, CasteDemographicsPage(), generateMetadata(), getCasteData(), Props, revalidate, computeElectionSnapshot(), DashboardPage() (+19 more)

### Community 122 - "election-results/page.tsx"
Cohesion: 0.27
Nodes (8): baseUrl, getHomePageData, HomePage(), metadata, GET(), getPagesSitemap, DataCatalogJsonLd(), getAllStates()

### Community 124 - "build_seat_map.py"
Cohesion: 0.36
Nodes (4): load(), main(), norm(), spell()

### Community 125 - "lucide-react"
Cohesion: 0.08
Nodes (31): lucide-react, CasteData, renderCasteCell(), CasteDemographicsClientProps, RANK_COLORS, AllianceSeat, AllianceSummary(), AllianceSummaryProps (+23 more)

### Community 126 - "RichText/index.tsx"
Cohesion: 0.32
Nodes (5): Code(), Props, CodeBlockProps, Props, CopyButton()

### Community 127 - "import-election-predictions.mts"
Cohesion: 0.32
Nodes (6): importSpec, main(), normalizeImagePath(), normalizeText(), RawPredictionFile, RawPredictionRecord

### Community 128 - "Request for the missing 2002 Uttar Pradesh result page (seat 403)"
Cohesion: 0.40
Nodes (4): Draft text, Request for the missing 2002 Uttar Pradesh result page (seat 403), What is missing, Where to ask

### Community 129 - "main"
Cohesion: 0.22
Nodes (5): main(), parse_summaries(), grab(), numbers(), result()

### Community 130 - "Findings"
Cohesion: 0.17
Nodes (11): C1 (Critical/gate). Programmatic page volume over the 50-page hard stop, Findings, H1 (High). `now` used as lastmod: the 2026-12-06 values are fabricated freshness, H2 (High). Prediction pages: UP entries duplicate TN content, H3 (High, coverage). State home pages missing from sitemap and unoptimized, L1 (Low). Missing/other, M1 (Medium). Stale-looking static lastmods, M2 (Medium). Election-analysis year coverage (+3 more)

### Community 131 - "seed-up-election-history.mts"
Cohesion: 0.24
Nodes (8): args, CsvRow, __dirname, dryRun, main(), normalizeParty(), PARTY_MAP, readCsv()

### Community 132 - "vitest"
Cohesion: 0.29
Nodes (6): vite-tsconfig-paths@5.1.4, @vitejs/plugin-react@4.5.2, vitest@3.2.3, vite-tsconfig-paths, @vitejs/plugin-react, vitest

### Community 133 - "PayloadRedirects/index.tsx"
Cohesion: 0.33
Nodes (7): PayloadRedirects(), Props, Collection, getCachedDocument(), getDocument(), getCachedRedirects(), getRedirects()

### Community 134 - "Copy, code patches and off-site edits"
Cohesion: 0.18
Nodes (10): 1. Stale homepage link (High, 5 min), 2. Post image doubled host (High, 5 min), 3. UP districts tagged "Tamil Nadu" (High, 15 min), 4. Homepage DataCatalog count (High, 10 min), 5. About page (High), 6. Predictions sitemap / pages (High), 7. Post caching (Medium), 8. Answer-first block for assembly pages (Medium) (+2 more)

### Community 135 - "seed-up-election-history-historical.mts"
Cohesion: 0.25
Nodes (7): args, __dirname, dryRun, ExtractedRow, loadYear(), main(), YEARS

### Community 136 - "SXO Analysis - indiastats.org (2026-12-09)"
Cohesion: 0.20
Nodes (9): Gap analysis (target = constituency page; sitewide weighting), Headline finding: page-type mismatch (HIGH to CRITICAL), Limitations, Persona scoring (Relevance/Clarity/Trust/Action, 25 each), Prioritized recommendations (weakest persona first), SERP analysis (WebSearch; live Google PAA/AIO not observable), SERP Features & Question Signals, SXO Analysis - indiastats.org (2026-12-09) (+1 more)

### Community 137 - "ThemeSelector/index.tsx"
Cohesion: 0.39
Nodes (6): SelectTrigger(), useTheme(), ThemeSelector(), defaultTheme, Theme, themeLocalStorageKey

### Community 138 - "Media.ts"
Cohesion: 0.20
Nodes (9): anyone(), authenticated(), isAuthenticated, Authors, Categories, dirname, filename, Media (+1 more)

### Community 139 - "IndiaStats.org SEO Audit 2026"
Cohesion: 0.25
Nodes (8): Analytics Event System (src/analytics), GEO / AI Search Readiness, Thin Blog Content and Missing Authors (E-E-A-T), Core Web Vitals Performance Fixes, IndiaStats.org SEO Audit 2026, GA4 Double-firing Fix (GTM only), Server-rendered JSON-LD Structured Data, Sitemap Fixes (districtId mapping, lastmod)

### Community 140 - "Semantic Cluster / Keyword Audit - indiastats.org"
Cohesion: 0.22
Nodes (8): Cannibalization, Caveats, Competitor Snapshot, Content Gap Matrix, Hub and Spoke, Keyword Opportunity Table, PAA / Questions (question-mining fallback), Semantic Cluster / Keyword Audit - indiastats.org

### Community 141 - "GEO / AI Search Readiness - indiastats.org (2026-12-09)"
Cohesion: 0.22
Nodes (8): AI crawler access (robots.txt, live == raw), Citability (SSR is good: all content in initial HTML), GEO / AI Search Readiness - indiastats.org (2026-12-09), llms.txt, Off-Site Entity Consistency, Platform readiness (qualitative; no paid measurement), Search & Entity Grounding Check (WebSearch Proxy), Top 5 changes

### Community 142 - "Technical SEO findings: indiastats.org (2026-12-09)"
Cohesion: 0.22
Nodes (8): Category status, Good, High, Issues, Low, Medium, Technical SEO findings: indiastats.org (2026-12-09), Why static crawl reaches only 22 of 1,449 URLs

### Community 143 - "push-db-schema.ts"
Cohesion: 0.38
Nodes (5): terraform-deploy.yml Deploy Pipeline (AGENTS.md account), Deployment via GHCR and dculus-infra, fixMissingSerialSequences(), fixOrphanedLockRels(), pushSchema()

### Community 145 - "State Configuration System (StateConfig registry)"
Cohesion: 0.25
Nodes (4): AI-generated Descriptions via AWS Bedrock, Adding a New State Guide, State Assembly GeoJSON Asset, State Config File Layer

### Community 146 - "Schema.org audit - indiastats.org (2026-12-09)"
Cohesion: 0.25
Nodes (7): Detected, Fix files (fixes/schema/), Issues, Missing opportunities, Schema.org audit - indiastats.org (2026-12-09), Score breakdown, TO CONFIRM (omitted from fixes)

### Community 147 - "scrape-with-playwright.ts"
Cohesion: 0.32
Nodes (6): playwright@1.56.1, playwright, main(), { Pool }, runOnce(), scrapePage()

### Community 148 - "Input"
Cohesion: 0.46
Nodes (5): BoothsPageClient(), trackLink(), Input(), Search(), useDebounce()

### Community 149 - "CrewAI ConstituencyFlow Pipeline"
Cohesion: 0.29
Nodes (7): CrewAI ConstituencyFlow Pipeline, Plan: CrewAI Wikipedia Constituency Extractor, Gemma 4 via Local Ollama, MediaWiki Wikitext Fetch and mwparserfromhell Parsing, Scraper Pipeline (fetch, parse, normalize, validate, seed), Data Scraper README (Wikipedia to State Data), Collection to Wikipedia Source Mapping

### Community 150 - "excelExport.ts"
Cohesion: 0.33
Nodes (6): handleExport(), ExcelExportOptions, ExcelExportRow, exportToExcel(), FlatElectionRow, flattenElectionDataForExcel()

### Community 151 - "computeElectionAnalysis"
Cohesion: 0.43
Nodes (6): computeElectionAnalysis(), buildFallback(), buildLostDeposits(), buildSecondPlaces(), buildThirdPlaces(), groupBy()

### Community 152 - "StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels)"
Cohesion: 0.33
Nodes (5): Remove Hardcoded State/Party Data Plan, historyStartYear Replaces Hardcoded 1977 Filters, partyColors.ts Delegation to State Config, StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels), XCardPreview Config-driven Refactor

### Community 153 - "fix-authors-schema.mts"
Cohesion: 0.33
Nodes (4): postgres@3.4.9, postgres, connectionString, sql

### Community 154 - "election-insights/route.ts"
Cohesion: 0.40
Nodes (4): buildElectionInsights(), GET(), getElectionInsights, WinnerData

### Community 155 - "election-results/route.ts"
Cohesion: 0.50
Nodes (3): ElectionResult, GET(), getElectionResults

### Community 156 - "parse_summaries"
Cohesion: 0.83
Nodes (4): parse_summaries(), grab(), one(), result()

### Community 157 - "Content Quality / E-E-A-T audit: indiastats.org (2026-12-09)"
Cohesion: 0.33
Nodes (5): Caveat, Content Quality / E-E-A-T audit: indiastats.org (2026-12-09), Cross-page fact contradictions, Programmatic assessment (1,274 assembly pages), Top issues

### Community 158 - "Performance / Core Web Vitals - indiastats.org (lab, 2026-12-09)"
Cohesion: 0.33
Nodes (5): Findings, Performance / Core Web Vitals - indiastats.org (lab, 2026-12-09), Prioritized actions (impact), Results, Verify / falsify

### Community 159 - "parse_summaries"
Cohesion: 1.00
Nodes (3): parse_summaries(), grab(), one()

### Community 163 - "migrate-schema"
Cohesion: 0.40
Nodes (5): migrate-schema, if, name, needs, runs-on

### Community 164 - "Action Plan: indiastats.org (audit 2026-12-09)"
Cohesion: 0.40
Nodes (4): 30-Day Recheck Protocol: **2027-01-08**, Action Plan: indiastats.org (audit 2026-12-09), Quick Wins (Days 1–7), Strategic Investments (Weeks 2–8)

### Community 165 - "Backlinks findings (Tier 0: Common Crawl + verify crawler; Moz/Bing/DataForSEO not configured)"
Cohesion: 0.40
Nodes (4): Backlinks findings (Tier 0: Common Crawl + verify crawler; Moz/Bing/DataForSEO not configured), Issues, Metrics, Recommendations

### Community 166 - "Visual / mobile audit (seo-visual)"
Cohesion: 0.40
Nodes (4): Automated checks (analyze_visual.py, all 4 pages), Findings, Not verified, Visual / mobile audit (seo-visual)

### Community 167 - "Fix kit — indiastats.org (audit 2026-12-09)"
Cohesion: 0.40
Nodes (4): Deploy checklist, Fix kit — indiastats.org (audit 2026-12-09), TO CONFIRM, Verify

### Community 175 - "mark-baseline-migration-applied.mts"
Cohesion: 0.10
Nodes (12): migrations, dotenv@16.4.7, dotenv, AUTHOR, POST_SLUGS, downloadImage(), main(), mimeToExt() (+4 more)

## Ambiguous Edges - Review These
- `Public PayloadCMS REST API` → `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`  [AMBIGUOUS]
  public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **31 isolated node(s):** `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)`, `formatNumber Shared Utility (Indian compact notation)`, `getEnglishName Bilingual Name Utility` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1255 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `MapInner.tsx`, `[assemblySlug]/page.tsx`, `electionPredictions.ts`, `Runtime Package Dependencies`, `payload.config.ts`, `Dev Package Dependencies`, `PayloadRedirects/index.tsx`, `[pageSlug]/page.tsx`, `XCardPreview.tsx`, `Header/Component.client.tsx`, `TwitterCardModal/index.tsx`, `ThemeSelector/index.tsx`, `[pageNumber]/page.tsx`, `AssemblyMap/index.tsx`, `next`, `cn`, `states/index.ts`, `CMS Seed Data`, `Input`, `Rich Text and Links`, `JsonLd.tsx`, `election-insights/route.ts`, `election-results/route.ts`, `Link/index.tsx`, `[districtSlug]/page.tsx`, `apiCache.ts`, `[assemblyId]/route.tsx`, `Payload Plugins`, `ElectionPredictionMap/index.tsx`, `[assemblyId]/route.ts`, `dotenv`, `Media Components and Heroes`, `link.ts`, `Pages/index.ts`, `[acNo]/page.tsx`, `(frontend)/layout.tsx`, `[assemblySlug]/page.tsx`, `HeaderTheme/index.tsx`, `[slug]/page.tsx`, `pagination.tsx`, `node_modules_types_react_index_d`, `booths/page.tsx`, `Update Predictor API`, `MapInner.tsx`, `track`, `import-predictions/route.ts`, `getStateBySlug`, `election-results/page.tsx`, `lucide-react`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **What connects `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `MapInner.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10487338748208314 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `Package Scripts` to `Wikidata Queries`, `Dev Package Dependencies`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `[assemblySlug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1225071225071225 - nodes in this community are weakly interconnected._
- **Why does `start` connect `Wikidata Queries` to `Package Scripts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Public PayloadCMS REST API` and `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._