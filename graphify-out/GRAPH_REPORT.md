# Graph Report - main_page  (2026-12-24)

## Corpus Check
- 500 files · ~938,267 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: (none) 8, .scss 5, .ttf 2)

## Summary
- 2986 nodes · 7485 edges · 153 communities (129 shown, 24 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 116 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1a368361`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- analytics/index.ts
- node_modules_types_react_index_d
- ElectionResultsMap/index.tsx
- Payload Generated Types
- getStateBySlug
- Runtime Package Dependencies
- payload.config.ts
- Dev Package Dependencies
- AssemblyPageClient.tsx
- select.tsx
- XCardPreview.tsx
- Layout and Select Controls
- ui.ts
- AdSense Import Workflow
- openpanel.ts
- Card/index.tsx
- AssemblyMap/index.tsx
- AssemblySearch/index.tsx
- events/index.ts
- getServerSideURL
- cn
- ConstituencyLeaderboard/index.tsx
- CMS Seed Data
- reserved-constituencies/page.tsx
- Rich Text and Links
- Multi-State Design Specs
- JsonLd.tsx
- Card
- Batch Blog Seeding
- Wikipedia Scraper Agents
- [pageSlug]/page.tsx
- Docker Build Workflow Steps
- Multi-State Fix Verification Report
- next
- getStateByCode
- TypeScript Config
- Legacy Deploy Workflow
- test-x-post.mjs
- Analytics Events Reference
- Wiki Flow State Models
- Docker Compose Services
- Payload Plugins
- Wikitext Parsing
- ElectionPredictionMap/index.tsx
- Package Scripts
- TwitterCardModal/index.tsx
- election-data-table/route.ts
- ECI Live Results Scraper
- Media Components and Heroes
- ImportPredictions/index.tsx
- AdSense to OpenPanel Script
- Pages/index.ts
- node_modules_types_react_index_d_useeffect
- MostWinningPartiesCard/index.tsx
- election-results Route Uses stateConfig.electionYears
- shadcn Components Config
- seed-up-data.mts
- [assemblySlug]/page.tsx
- Multi-State Implementation Issues - Deep Dive Analysis
- CLAUDE.md Project Guide
- Wiki Flow Orchestration
- SEO Blog Expansion Plan
- Before/After Comparison - Multi-State Fix
- seed-blog-posts.mts
- node_modules_types_react_index_d
- [[...segments]]/not-found.tsx
- Wikidata Queries
- Schema Migration Job
- Deploy Workflow Steps
- AdSense OAuth Script
- electionResults.ts
- components/CommandPalette/index.tsx
- layout.ts
- extract_2017.py
- Deploy Job Permissions
- [slug]/page.tsx
- main
- Build and Push Job
- Multi-State Implementation Fix Summary
- [pageNumber]/page.tsx
- ci.yml
- Uttar Pradesh Data Availability Report
- Remotion Reel Video
- SharePageClient.tsx
- load-up-test-db.mts
- main
- Client Analytics SDKs
- Tailwind Config
- Analytics Standardization - Implementation Complete ✅
- Election Prediction Page
- extract_2012.py
- Deploy Environment Variables
- importMap.js
- Workflow Change Detection
- seed-up-election-history-historical.mts
- Database Baseline Migration
- seed-up-election-history.mts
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
- @payloadcms/next
- Election Predictions Implementation
- PayloadRedirects/index.tsx
- import-predictions/route.ts
- re
- tracker.ts
- [...slug]/route.ts
- [assemblySlug]/page.tsx
- homeData.ts
- next.config.js
- build_seat_map.py
- useStateConfig
- Code/Component.tsx
- ref_node_fs
- Request for the missing 2002 Uttar Pradesh result page (seat 403)
- AnalyticsTracker.tsx
- states/index.ts
- import-election-predictions.mts
- vitest
- clarityTracking.ts
- parse_summaries
- seed-blog-post-images.mts
- SeatExplorer
- parse_summaries
- assemblyRouting.ts
- DashboardClient.tsx
- staticData.ts
- html-to-image
- leaflet-style-import.ts
- fix-authors-schema.mts
- @playwright/test
- @payloadcms/plugin-redirects
- prism-react-renderer
- @radix-ui/react-tooltip
- react-dom@19.2.1
- pnpm
- (payload)/layout.tsx
- migrate-schema
- dotenv

## God Nodes (most connected - your core abstractions)
1. `next` - 126 edges
2. `payload` - 124 edges
3. `Card()` - 87 edges
4. `CardContent()` - 87 edges
5. `cn()` - 86 edges
6. `getPartyColor()` - 80 edges
7. `getServerSideURL()` - 63 edges
8. `lucide-react` - 59 edges
9. `getStateBySlug()` - 47 edges
10. `cleanName()` - 45 edges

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
- 2-file cycle: `src/blocks/MediaBlock/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/MediaBlock/Component.tsx`
- 2-file cycle: `src/blocks/CallToAction/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/CallToAction/Component.tsx`

## Hyperedges (group relationships)
- **Blog Batch 2 Publishing Pipeline** — docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_lexical_helpers, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_seed_script, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_pexels_script [EXTRACTED 1.00]
- **New State Onboarding (config, assets, data sourcing)** — docs_adding_new_state_state_config_file, docs_adding_new_state_geojson_map, docs_adding_new_state_statecode_partitioning, data_scraper_readme_agent_pipeline, docs_superpowers_plans_2026_06_02_remove_hardcoded_data_single_source_of_truth [INFERRED 0.75]
- **Config-Driven Multi-State Rollout** — docs_superpowers_specs_2026_06_02_remove_hardcoded_data_design_stateconfig, docs_uttar_pradesh_data_requirements_up_state_config, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_browse_by_state, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_bloc_cards [INFERRED 0.85]

## Communities (153 total, 24 thin omitted)

### Community 0 - "analytics/index.ts"
Cohesion: 0.15
Nodes (21): BUTTON_NAMES, ButtonName, CONTENT_TYPES, ContentType, ERROR_SEVERITY, ERROR_TYPES, ErrorSeverity, ErrorType (+13 more)

### Community 1 - "node_modules_types_react_index_d"
Cohesion: 0.13
Nodes (44): ClosestMarginByPartyCard(), ContestIntensityCard(), DistrictDominanceCard(), DepositGauge(), LostDepositsCard(), PluralityWinnersCard(), RunnerUpCard(), SecondPlaceCard() (+36 more)

### Community 2 - "ElectionResultsMap/index.tsx"
Cohesion: 0.21
Nodes (19): ElectionResultsMap(), flyToSeat(), ElectionResultsMapProps, getFeatureAssemblyId(), getPolygonCentroid(), MajorityBar(), MapTooltip(), PartyRow() (+11 more)

### Community 3 - "Payload Generated Types"
Cohesion: 0.03
Nodes (65): Alliance, AlliancesSelect, ArchiveBlockSelect, AssembliesSelect, Assembly, Auth, AuthorsSelect, Booth (+57 more)

### Community 4 - "getStateBySlug"
Cohesion: 0.08
Nodes (38): GET(), revalidate, AssemblyMapPage(), generateMetadata(), getCasteData(), getMapStats(), Props, revalidate (+30 more)

### Community 5 - "Runtime Package Dependencies"
Cohesion: 0.04
Nodes (47): dependencies, class-variance-authority@^0.7.0, clsx@^2.1.1, cross-env@^7.0.3, geist@^1.3.0, graphql@^16.8.2, lucide-react@^0.378.0, next@15.4.10 (+39 more)

### Community 6 - "payload.config.ts"
Cohesion: 0.05
Nodes (40): compat, __dirname, eslintConfig, __filename, payload, main(), UPDATES, anyone() (+32 more)

### Community 7 - "Dev Package Dependencies"
Cohesion: 0.06
Nodes (46): description, devDependencies, autoprefixer@^10.4.19, copyfiles@^2.4.1, eslint@^9.16.0, eslint-config-next@15.4.7, @eslint/eslintrc@^3.2.0, jsdom@26.1.0 (+38 more)

### Community 8 - "AssemblyPageClient.tsx"
Cohesion: 0.09
Nodes (28): AllianceData, AssemblyData, AssemblyPageClient(), AssemblyPageClientProps, Candidate, CasteData, ElectionYear, formatNumber() (+20 more)

### Community 9 - "select.tsx"
Cohesion: 0.36
Nodes (8): SelectContent(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton(), SelectSeparator(), useTheme(), ThemeSelector()

### Community 10 - "XCardPreview.tsx"
Cohesion: 0.21
Nodes (48): Badge(), BlocSection(), cardBase, CardData, CASTE_COLORS, CasteSection(), cleanName(), deriveStats() (+40 more)

### Community 11 - "Layout and Select Controls"
Cohesion: 0.10
Nodes (25): metadata, RootLayout(), Logo(), Props, OrganizationJsonLd(), WebsiteJsonLd(), CASTE_DEMOGRAPHICS_STATES, Footer() (+17 more)

### Community 12 - "ui.ts"
Cohesion: 0.19
Nodes (18): class-variance-authority, metadata, XCardLayout(), Pagination(), buttonVariants, CardDescription(), CardFooter(), Checkbox() (+10 more)

### Community 13 - "AdSense Import Workflow"
Cohesion: 0.04
Nodes (44): concurrency, cancel-in-progress, group, description, required, type, ADSENSE_ACCOUNT, ADSENSE_IMPORT_START_DATE (+36 more)

### Community 14 - "openpanel.ts"
Cohesion: 0.13
Nodes (18): @openpanel/nextjs@1.5.4, @openpanel/nextjs, vitest, getOp(), isOpenPanelEnabled(), OPENPANEL_API_URL, OPENPANEL_CLIENT_ID, OPENPANEL_DNT_FILTER (+10 more)

### Community 15 - "Card/index.tsx"
Cohesion: 0.27
Nodes (7): Card(), CardPostData, CollectionArchive(), Props, Props, useClickableCard(), UseClickableCardType

### Community 16 - "AssemblyMap/index.tsx"
Cohesion: 0.11
Nodes (23): react-leaflet, AssemblyMap(), getAssemblyId(), onEachFeature(), styleFeature(), AssemblyMapProps, CASTE_COLORS, CasteDataMap (+15 more)

### Community 17 - "AssemblySearch/index.tsx"
Cohesion: 0.22
Nodes (19): @payloadcms/plugin-form-builder, react-hook-form, Checkbox(), Country(), countryOptions, Email(), Error(), Message() (+11 more)

### Community 18 - "events/index.ts"
Cohesion: 0.25
Nodes (18): AssemblyComparedProperties, AssemblyViewedProperties, ButtonClickedProperties, ElectionYearSelectedProperties, ErrorOccurredProperties, EventHandler, EventProperties, LinkClickedProperties (+10 more)

### Community 19 - "getServerSideURL"
Cohesion: 0.08
Nodes (34): next, next-sitemap, baseUrl, metadata, baseUrl, metadata, Args, generateMetadata() (+26 more)

### Community 20 - "cn"
Cohesion: 0.10
Nodes (34): trackClicked(), getPageContext(), handleAssemblySearch(), handleDistrictSelect(), handleSearchClick(), handleSelect(), AssemblyElectionData, CandidateData (+26 more)

### Community 21 - "ConstituencyLeaderboard/index.tsx"
Cohesion: 0.14
Nodes (18): GET(), getElectionAnalysis, ConstituencyLeaderboardProps, Tab, TABS, GenderDistrictChartProps, buildRowCounts(), HemicycleChart() (+10 more)

### Community 22 - "CMS Seed Data"
Cohesion: 0.11
Nodes (20): POST(), contactForm, contact(), ContactArgs, home(), HomeArgs, image1, image2 (+12 more)

### Community 23 - "reserved-constituencies/page.tsx"
Cohesion: 0.19
Nodes (14): generateMetadata(), load(), partyCounts(), percent(), Props, ReservedConstituenciesPage(), revalidate, seatCounts() (+6 more)

### Community 24 - "Rich Text and Links"
Cohesion: 0.13
Nodes (26): ArchiveBlock(), BannerBlock(), Props, CallToActionBlock(), ContentBlock(), MediaBlock(), Props, blockComponents (+18 more)

### Community 25 - "Multi-State Design Specs"
Cohesion: 0.08
Nodes (25): Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation), formatNumber Shared Utility (Indian compact notation), getEnglishName Bilingual Name Utility, getServerSideURL Replaces Inline baseUrl, Phase 3 Performance (OG asset caching, Cache-Control, DB-level filtering), Codebase Cleanup Implementation Plan, Skeleton and SectionAccent UI Primitives, [stateSlug] error.tsx and loading.tsx Resilience (+17 more)

### Community 26 - "JsonLd.tsx"
Cohesion: 0.11
Nodes (24): AboutPage(), baseUrl, formatNumber(), getStats(), metadata, STATE_COVERAGE_LINES, baseUrl, metadata (+16 more)

### Community 27 - "Card"
Cohesion: 0.06
Nodes (54): recharts, AllianceData, Assembly, CasteData, DistrictData, DistrictPageClient(), DistrictPageClientProps, ElectionData (+46 more)

### Community 28 - "Batch Blog Seeding"
Cohesion: 0.16
Nodes (19): BlogPostSeed, bulletList(), heading(), LexicalNode, listItem(), paragraph(), richText(), text() (+11 more)

### Community 29 - "Wikipedia Scraper Agents"
Cohesion: 0.15
Nodes (6): make_list_agent(), fetch_one(), fetch_wikipedia_wikitext(), fetch_wikitext(), search_and_fetch_wikipedia(), search_wikipedia_title()

### Community 30 - "[pageSlug]/page.tsx"
Cohesion: 0.18
Nodes (14): Args, dynamic, generateMetadata(), Page(), queryPageBySlug, RenderBlocks(), LivePreviewListener(), homeStatic (+6 more)

### Community 31 - "Docker Build Workflow Steps"
Cohesion: 0.09
Nodes (23): with, build-args, cache-from, cache-to, context, filters, ignore-versions, images (+15 more)

### Community 32 - "Multi-State Fix Verification Report"
Cohesion: 0.05
Nodes (37): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Backend Verification ✅, API Calls with stateCode ✅, Backward Compatibility ✅, Code Verification ✅ (+29 more)

### Community 33 - "next"
Cohesion: 0.06
Nodes (36): GET(), getAlliances, buildAssemblyInfo(), GET(), getAssemblyInfo, buildBooth(), GET(), getBooth (+28 more)

### Community 34 - "getStateByCode"
Cohesion: 0.09
Nodes (22): generateRoutingMap(), stateCodeToSlug(), _fontBold, _fontRegular, GET(), revalidate, runtime, _fontBold (+14 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+14 more)

### Community 36 - "Legacy Deploy Workflow"
Cohesion: 0.09
Nodes (21): environment, name, runs-on, steps, GH_TOKEN, VERSION, version, jobs (+13 more)

### Community 37 - "test-x-post.mjs"
Cohesion: 0.12
Nodes (13): appClient, args, assemblyId, assemblyIdx, __dirname, DISTRICT_MAP, districtId, dryRun (+5 more)

### Community 38 - "Analytics Events Reference"
Cohesion: 0.18
Nodes (9): Analytics Events Reference, Assembly Interactions, Common Properties (all `trackClicked` calls), Examples, Search Interactions, `trackClicked`, TypeScript Event Types, UI Interactions (+1 more)

### Community 39 - "Wiki Flow State Models"
Cohesion: 0.15
Nodes (5): _parse_constituency_data(), ConstituencyRecord, ElectionResult, WikidataItem, WikiFlowState

### Community 40 - "Docker Compose Services"
Cohesion: 0.10
Nodes (20): driver, command, image, logging, ports, volumes, command, depends_on (+12 more)

### Community 41 - "Payload Plugins"
Cohesion: 0.21
Nodes (7): @payloadcms/plugin-search@3.68.4, @payloadcms/plugin-search, revalidateRedirects(), generateURL(), plugins, beforeSyncWithSearch(), searchFields

### Community 42 - "Wikitext Parsing"
Cohesion: 0.14
Nodes (9): make_detail_agent(), _clean(), extract_election_years_from_text(), extract_links(), extract_plain_text(), parse_constituency_infobox(), parse_constituency_list_table(), parse_infobox() (+1 more)

### Community 43 - "ElectionPredictionMap/index.tsx"
Cohesion: 0.13
Nodes (19): ElectionPredictionMap(), ElectionPredictionMapProps, ForecastBar(), getDisplayText(), getFeatureAssemblyId(), getPolygonCentroid(), HighlightFilter, matchesHighlight() (+11 more)

### Community 44 - "Package Scripts"
Cohesion: 0.09
Nodes (22): scripts, build, dev, dev:next, dev:prod, eci:push, generate:importmap, generate:types (+14 more)

### Community 45 - "TwitterCardModal/index.tsx"
Cohesion: 0.24
Nodes (10): QuickViewContent, TwitterCardModal(), TwitterCardModalProps, AssemblyData, DialogContent, DialogDescription, DialogFooter(), DialogHeader() (+2 more)

### Community 46 - "election-data-table/route.ts"
Cohesion: 0.16
Nodes (18): AssemblyElectionData, buildElectionDataTable(), CandidateData, ElectionDataTableResponse, GET(), getElectionDataTable, getElectionYears, isNota() (+10 more)

### Community 47 - "ECI Live Results Scraper"
Cohesion: 0.13
Nodes (11): playwright@1.56.1, playwright, Candidate, ConstResult, PARTY_NAME_MAP, require, yearArg, main() (+3 more)

### Community 48 - "Media Components and Heroes"
Cohesion: 0.22
Nodes (7): ImageMedia(), Props, VideoMedia(), cssVariables, image3, Media, getMediaUrl()

### Community 49 - "ImportPredictions/index.tsx"
Cohesion: 0.26
Nodes (8): @payloadcms/ui@3.68.4, @payloadcms/ui, ImportPredictions(), ParsedFile, PredictorOption, BeforeDashboard(), SeedButton(), SuccessMessage()

### Community 50 - "AdSense to OpenPanel Script"
Cohesion: 0.17
Nodes (14): args, catchUp, dateArg, dates, env(), github(), importDay(), loadState() (+6 more)

### Community 51 - "Pages/index.ts"
Cohesion: 0.07
Nodes (32): @payloadcms/plugin-seo@3.68.4, @payloadcms/plugin-seo, @payloadcms/richtext-lexical, authenticatedOrPublished(), Archive, Banner, CallToAction, Code (+24 more)

### Community 52 - "node_modules_types_react_index_d_useeffect"
Cohesion: 0.16
Nodes (12): FormBlock(), FormBlockType, fields, AdminBar(), collectionLabels, Title(), Assembly, AssemblySearchProps (+4 more)

### Community 53 - "MostWinningPartiesCard/index.tsx"
Cohesion: 0.18
Nodes (12): AllianceData, AllianceWins, Candidate, ElectionData, getLeaderImage(), MostWinningPartiesCard(), renderAllianceView(), renderPartyView() (+4 more)

### Community 55 - "shadcn Components Config"
Cohesion: 0.14
Nodes (13): aliases, components, utils, rsc, $schema, style, tailwind, baseColor (+5 more)

### Community 56 - "seed-up-data.mts"
Cohesion: 0.20
Nodes (10): ALLIANCES, __dirname, DISTRICT_RENAME, DISTRICT_ZONE, getZoneId(), getZoneName(), main(), normalizeDistrictName() (+2 more)

### Community 57 - "[assemblySlug]/page.tsx"
Cohesion: 0.08
Nodes (37): dynamicParams, FormerSeatPage(), generateMetadata(), Props, resolve(), revalidate, dynamicParams, FormerConstituenciesPage() (+29 more)

### Community 58 - "Multi-State Implementation Issues - Deep Dive Analysis"
Cohesion: 0.06
Nodes (32): 1. **Assembly Detail Page** ✅, 1. **AssemblyMap Component** ❌ CRITICAL, 2. **Dashboard Page** ✅, 2. **ElectionInsightsPanel Component** ❌ MODERATE, 3. **CasteDemographicsClient** ❌ MODERATE, 3. **District Page** ✅, 4. **BoothsPageClient** ❌ MODERATE, 5. **BoothPageClient** ❌ LOW (Likely OK) (+24 more)

### Community 59 - "CLAUDE.md Project Guide"
Cohesion: 0.04
Nodes (39): AGENTS.md Agent Operating Notes, terraform-deploy.yml Deploy Pipeline (AGENTS.md account), Verification Gotchas (no typecheck script, lint ignored in build, e2e port mismatch), CrewAI ConstituencyFlow Pipeline, Plan: CrewAI Wikipedia Constituency Extractor, Gemma 4 via Local Ollama, MediaWiki Wikitext Fetch and mwparserfromhell Parsing, Analytics Event System (src/analytics) (+31 more)

### Community 61 - "SEO Blog Expansion Plan"
Cohesion: 0.17
Nodes (11): Shared Lexical richText Helpers and BlogPostSeed, Pexels Hero Image Script, TN + UP SEO Blog Post Expansion Implementation Plan, seed-blog-posts-batch2 Seed Script, TN + UP SEO Blog Post Expansion Design, 2026 Tamil Nadu Result: TVK 108 Seats, Short of 118 Majority, ads.txt Google AdSense Seller Authorization, llms.txt IndiaStats.org Overview (+3 more)

### Community 62 - "Before/After Comparison - Multi-State Fix"
Cohesion: 0.06
Nodes (31): After ✅, After ✅, After ✅, After ✅, After ✅, After Fix ✅, AssemblyMap - Election Results API Call, AssemblyMap - Election Year Dropdown (+23 more)

### Community 63 - "seed-blog-posts.mts"
Cohesion: 0.21
Nodes (7): TARGET_SLUGS, bulletList(), heading(), LexicalNode, listItem(), posts, text()

### Community 64 - "node_modules_types_react_index_d"
Cohesion: 0.11
Nodes (25): lucide-react, AllianceSeat, AllianceSummary(), AllianceSummaryProps, CASTE_COLORS, CasteData, CasteDemographicsCardProps, CASTE_COLORS (+17 more)

### Community 65 - "[[...segments]]/not-found.tsx"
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

### Community 70 - "electionResults.ts"
Cohesion: 0.18
Nodes (17): buildDataset(), buildTallies(), DISTRICTS, DUMMY_RESULTS, ElectionResultsDataset, generateResult(), r(), NAMES (+9 more)

### Community 71 - "components/CommandPalette/index.tsx"
Cohesion: 0.06
Nodes (42): @microsoft/clarity@1.0.2, @microsoft/clarity, PageClient(), PageClient(), PageClient(), PageClient(), PostAnalytics, PageClient() (+34 more)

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
Nodes (16): Args, generateMetadata(), Post(), queryPostBySlug, revalidate, RelatedPosts(), RelatedPostsProps, AdSlot() (+8 more)

### Community 76 - "main"
Cohesion: 0.22
Nodes (5): main(), parse_summaries(), grab(), numbers(), result()

### Community 77 - "Build and Push Job"
Cohesion: 0.22
Nodes (9): if, name, needs, outputs, runs-on, build-and-push, image_digest, image_tag (+1 more)

### Community 78 - "Multi-State Implementation Fix Summary"
Cohesion: 0.08
Nodes (25): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Layer Summary, Build Test, Changes Made, Components Not Requiring Changes ✅ (+17 more)

### Community 79 - "[pageNumber]/page.tsx"
Cohesion: 0.21
Nodes (9): Page(), Args, generateMetadata(), Page(), revalidate, revalidate, defaultCollectionLabels, defaultLabels (+1 more)

### Community 80 - "ci.yml"
Cohesion: 0.08
Nodes (25): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+17 more)

### Community 81 - "Uttar Pradesh Data Availability Report"
Cohesion: 0.08
Nodes (24): API Limit Fix, API Response Examples, Commits, Compare Mode, Conclusion ✅, Config Updates ✅, Data Verification ✅, Database Records (+16 more)

### Community 82 - "Remotion Reel Video"
Cohesion: 0.28
Nodes (5): remotion@4.0.394, remotion, sampleData, ReelCard(), ReelCardProps

### Community 83 - "SharePageClient.tsx"
Cohesion: 0.10
Nodes (31): Common Properties (all `trackViewed` calls), Content Views, Page Views, `trackViewed`, PAGE_NAMES, trackViewed(), ViewedEvent, setPageContext() (+23 more)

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

### Community 92 - "importMap.js"
Cohesion: 0.25
Nodes (7): @payloadcms/storage-azure@3.68.4, @payloadcms/storage-azure, BeforeLogin(), RowLabel(), HeaderClientProps, RowLabel(), Header

### Community 93 - "Workflow Change Detection"
Cohesion: 0.40
Nodes (5): name, outputs, runs-on, changes, app

### Community 94 - "seed-up-election-history-historical.mts"
Cohesion: 0.25
Nodes (7): args, __dirname, dryRun, ExtractedRow, loadYear(), main(), YEARS

### Community 95 - "Database Baseline Migration"
Cohesion: 0.25
Nodes (3): migrations, @payloadcms/db-postgres@3.68.4, @payloadcms/db-postgres

### Community 96 - "seed-up-election-history.mts"
Cohesion: 0.24
Nodes (8): args, CsvRow, __dirname, dryRun, main(), normalizeParty(), PARTY_MAP, readCsv()

### Community 97 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 98 - "booths/page.tsx"
Cohesion: 0.21
Nodes (21): BoothPageClient(), BoothPage(), generateMetadata(), loadBooth(), Props, shortAddress(), boothNumber(), BoothsAssembly (+13 more)

### Community 99 - "Update Predictor API"
Cohesion: 0.50
Nodes (4): maxDuration, normalizeImagePath(), POST(), UpdatePredictorBody

### Community 100 - "MapInner.tsx"
Cohesion: 0.26
Nodes (11): ElectionAnalysisMap, MapSkeleton(), acToId(), ConstituencyPopup(), ElectionAnalysisMapInner(), ElectionAnalysisMapProps, GeoLayer(), L (+3 more)

### Community 101 - "X Daily Post - Sequential Template Implementation"
Cohesion: 0.13
Nodes (14): Automated Schedule (Can be enabled), Card URLs, Environment Variables, Example Posting Sequence, Future Enhancements, How It Works, Implementation Details, Overview (+6 more)

### Community 103 - "engines"
Cohesion: 0.67
Nodes (3): engines, node, pnpm

### Community 114 - "@payloadcms/next"
Cohesion: 0.29
Nodes (5): @payloadcms/next@3.68.4, @payloadcms/next, GET, OPTIONS, POST

### Community 115 - "Election Predictions Implementation"
Cohesion: 0.15
Nodes (12): Collection Design, Commands, Current Imported Dataset, `election-predictions`, Election Predictions Implementation, Files Added, Future Imports, Import Script (+4 more)

### Community 116 - "PayloadRedirects/index.tsx"
Cohesion: 0.33
Nodes (7): PayloadRedirects(), Props, Collection, getCachedDocument(), getDocument(), getCachedRedirects(), getRedirects()

### Community 117 - "import-predictions/route.ts"
Cohesion: 0.38
Nodes (6): POST(), importPredictions(), ImportPredictionsInput, ImportPredictionsResult, normalizeImagePath(), normalizeText()

### Community 118 - "re"
Cohesion: 0.21
Nodes (6): add_columns(), candidate_blocks(), candidate_rows(), main(), match(), number()

### Community 119 - "tracker.ts"
Cohesion: 0.11
Nodes (18): build(), classifyRoute(), ContentGroup, GROUP, PageType, RESERVED_TOP_LEVEL, RouteContext, safeDecode() (+10 more)

### Community 120 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 121 - "[assemblySlug]/page.tsx"
Cohesion: 0.10
Nodes (28): ElectionDataPage(), metadata, AssemblyPage(), buildAssemblyDescription(), cleanBilingual(), generateMetadata(), _getAssemblyData(), getAssemblyData() (+20 more)

### Community 122 - "homeData.ts"
Cohesion: 0.17
Nodes (17): HomeTracker(), baseUrl, faqs(), HomePage(), metadata, number(), StateResult(), MapShapes (+9 more)

### Community 124 - "build_seat_map.py"
Cohesion: 0.36
Nodes (4): load(), main(), norm(), spell()

### Community 125 - "useStateConfig"
Cohesion: 0.07
Nodes (27): CasteData, CasteDemographicsClient(), renderCasteCell(), CasteDemographicsClientProps, RANK_COLORS, AssemblySearch(), renderCasteCell(), CasteComparisonTableProps (+19 more)

### Community 126 - "Code/Component.tsx"
Cohesion: 0.23
Nodes (8): Code(), Props, CodeBlock(), CodeBlockProps, Props, CopyButton(), internalDocToHref(), jsxConverters()

### Community 128 - "Request for the missing 2002 Uttar Pradesh result page (seat 403)"
Cohesion: 0.40
Nodes (4): Draft text, Request for the missing 2002 Uttar Pradesh result page (seat 403), What is missing, Where to ask

### Community 129 - "AnalyticsTracker.tsx"
Cohesion: 0.23
Nodes (13): Common Properties (all `trackImpression` calls), `trackImpression`, AnalyticsTracker(), currentTheme(), deviceClass(), reportWebVital(), safeHost(), SCROLL_MILESTONES (+5 more)

### Community 130 - "states/index.ts"
Cohesion: 0.06
Nodes (41): _fontBold, _fontRegular, GET(), revalidate, runtime, CasteData, CasteDemographicsPage(), generateMetadata() (+33 more)

### Community 131 - "import-election-predictions.mts"
Cohesion: 0.32
Nodes (6): importSpec, main(), normalizeImagePath(), normalizeText(), RawPredictionFile, RawPredictionRecord

### Community 132 - "vitest"
Cohesion: 0.40
Nodes (4): vite-tsconfig-paths@5.1.4, @vitejs/plugin-react@4.5.2, vite-tsconfig-paths, @vitejs/plugin-react

### Community 133 - "clarityTracking.ts"
Cohesion: 0.43
Nodes (7): trackWithLegacyProviders(), grantConsent(), identifyUser(), isClarityReady(), setDimension(), trackEvent(), upgradeSession()

### Community 134 - "parse_summaries"
Cohesion: 0.83
Nodes (4): parse_summaries(), grab(), one(), result()

### Community 135 - "seed-blog-post-images.mts"
Cohesion: 0.43
Nodes (6): downloadImage(), main(), mimeToExt(), PixabayHit, POST_QUERIES, searchPixabay()

### Community 136 - "SeatExplorer"
Cohesion: 0.52
Nodes (7): SeatExplorer(), chooseState(), go(), highlight(), onKeyDown(), show(), track()

### Community 137 - "parse_summaries"
Cohesion: 1.00
Nodes (3): parse_summaries(), grab(), one()

### Community 138 - "assemblyRouting.ts"
Cohesion: 0.50
Nodes (4): ASSEMBLY_ROUTING_MAP, AssemblyRouteInfo, buildAssemblyUrl(), getAssemblyRoute()

### Community 139 - "DashboardClient.tsx"
Cohesion: 0.16
Nodes (11): BoothPageClientProps, BoothsPageClient(), BoothsPageClientProps, trackLink(), BoothRow, AssemblyData, DashboardClientProps, EXPLORE_CARDS (+3 more)

### Community 141 - "html-to-image"
Cohesion: 0.50
Nodes (4): html-to-image@1.11.13, html-to-image, handleDownload(), handleShareTwitter()

### Community 143 - "fix-authors-schema.mts"
Cohesion: 0.33
Nodes (4): postgres@3.4.9, postgres, connectionString, sql

### Community 163 - "migrate-schema"
Cohesion: 0.40
Nodes (5): migrate-schema, if, name, needs, runs-on

### Community 175 - "dotenv"
Cohesion: 0.29
Nodes (4): dotenv@16.4.7, dotenv, AUTHOR, POST_SLUGS

## Ambiguous Edges - Review These
- `Public PayloadCMS REST API` → `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`  [AMBIGUOUS]
  public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **31 isolated node(s):** `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)`, `formatNumber Shared Utility (Indian compact notation)`, `getEnglishName Bilingual Name Utility` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1136 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `getServerSideURL` to `AnalyticsTracker.tsx`, `states/index.ts`, `node_modules_types_react_index_d`, `getStateBySlug`, `Runtime Package Dependencies`, `payload.config.ts`, `Dev Package Dependencies`, `AssemblyPageClient.tsx`, `ElectionResultsMap/index.tsx`, `Layout and Select Controls`, `DashboardClient.tsx`, `ui.ts`, `Card/index.tsx`, `AssemblyMap/index.tsx`, `cn`, `ConstituencyLeaderboard/index.tsx`, `reserved-constituencies/page.tsx`, `Rich Text and Links`, `JsonLd.tsx`, `Card`, `[pageSlug]/page.tsx`, `next`, `getStateByCode`, `Payload Plugins`, `ElectionPredictionMap/index.tsx`, `TwitterCardModal/index.tsx`, `election-data-table/route.ts`, `Media Components and Heroes`, `Pages/index.ts`, `node_modules_types_react_index_d_useeffect`, `MostWinningPartiesCard/index.tsx`, `[assemblySlug]/page.tsx`, `[[...segments]]/not-found.tsx`, `[slug]/page.tsx`, `[pageNumber]/page.tsx`, `SharePageClient.tsx`, `booths/page.tsx`, `Update Predictor API`, `MapInner.tsx`, `PayloadRedirects/index.tsx`, `[assemblySlug]/page.tsx`, `homeData.ts`, `useStateConfig`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `analytics/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1452991452991453 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `payload.config.ts` to `node_modules_types_react_index_d`, `states/index.ts`, `import-election-predictions.mts`, `getStateBySlug`, `Runtime Package Dependencies`, `Dev Package Dependencies`, `seed-blog-post-images.mts`, `Layout and Select Controls`, `getServerSideURL`, `(payload)/layout.tsx`, `CMS Seed Data`, `Rich Text and Links`, `JsonLd.tsx`, `Batch Blog Seeding`, `[pageSlug]/page.tsx`, `next`, `getStateByCode`, `Payload Plugins`, `election-data-table/route.ts`, `dotenv`, `Pages/index.ts`, `seed-up-data.mts`, `[assemblySlug]/page.tsx`, `CLAUDE.md Project Guide`, `seed-blog-posts.mts`, `[slug]/page.tsx`, `[pageNumber]/page.tsx`, `seed-up-election-history-historical.mts`, `Database Baseline Migration`, `seed-up-election-history.mts`, `booths/page.tsx`, `Update Predictor API`, `PayloadRedirects/index.tsx`, `import-predictions/route.ts`, `[assemblySlug]/page.tsx`, `homeData.ts`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `node_modules_types_react_index_d` be split into smaller, more focused modules?**
  _Cohesion score 0.12727272727272726 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `Package Scripts` to `Wikidata Queries`, `Dev Package Dependencies`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Public PayloadCMS REST API` and `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._