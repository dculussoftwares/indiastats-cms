# Graph Report - indiastats-cms  (2026-12-02)

## Corpus Check
- 482 files · ~896,918 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 71 file(s) not represented in the graph (top: .xls 30, .csv 21, (none) 7)

## Summary
- 2870 nodes · 7224 edges · 138 communities (121 shown, 17 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 114 edges (avg confidence: 0.87)
- Token cost: 310,324 input · 0 output

## Graph Freshness
- Built from commit: `850cd785`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- analytics/index.ts
- getPartyColor
- AssemblyPageClient.tsx
- Payload Generated Types
- electionPredictions.ts
- Runtime Package Dependencies
- Payload Config and Collections
- Dev Package Dependencies
- node_modules_types_react_index_d
- node_modules_types_react_index_d
- XCardPreview.tsx
- Layout and Select Controls
- ElectionResultsMap/index.tsx
- AdSense Import Workflow
- openpanel.ts
- [pageNumber]/page.tsx
- AssemblyMap/index.tsx
- cn
- MapInner.tsx
- states/index.ts
- Election Data Tables
- getServerSideURL
- CMS Seed Data
- ElectionPredictionMap/index.tsx
- Rich Text and Links
- Multi-State Design Specs
- JsonLd.tsx
- trackViewed
- Batch Blog Seeding
- Wikipedia Scraper Agents
- [slug]/page.tsx
- Docker Build Workflow Steps
- Multi-State Fix Verification Report
- next
- getStateByCode
- TypeScript Config
- Legacy Deploy Workflow
- electionResults.ts
- Code/Component.tsx
- Wiki Flow State Models
- Docker Compose Services
- Payload Plugins
- Wikitext Parsing
- dotenv
- Package Scripts
- trackClicked
- Posts/index.ts
- ECI Live Results Scraper
- Media Components and Heroes
- stateCodeToSlug
- AdSense to OpenPanel Script
- X Post Test Script
- node_modules_types_react_index_d_usestate
- Pages/index.ts
- election-results Route Uses stateConfig.electionYears
- shadcn Components Config
- seed-up-data.mts
- [acNo]/page.tsx
- Multi-State Implementation Issues - Deep Dive Analysis
- CLAUDE.md Project Guide
- Wiki Flow Orchestration
- SEO Blog Expansion Plan
- Before/After Comparison - Multi-State Fix
- Initial Blog Seeding
- events/index.ts
- importMap.js
- Wikidata Queries
- Schema Migration Job
- Deploy Workflow Steps
- AdSense OAuth Script
- (frontend)/layout.tsx
- HeaderTheme/index.tsx
- layout.ts
- extract_2017.py
- Deploy Job Permissions
- [pageSlug]/page.tsx
- card.tsx
- Build and Push Job
- Multi-State Implementation Fix Summary
- dashboard/page.tsx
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
- Authors Schema Fix
- Workflow Change Detection
- Workflow Triggers
- Database Baseline Migration
- next
- Prettier Config
- extract_2002.py
- Update Predictor API
- parse_summaries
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
- Analytics Events Reference
- import-predictions/route.ts
- check_form20.py
- tracker.ts
- [assemblyId]/route.ts
- formerSeatMap.ts
- seed-up-election-history.mts
- former-constituencies/[year]/page.tsx
- build_seat_map.py
- seed-up-election-history-historical.mts
- import-election-predictions.mts
- seed-blog-post-images.mts
- Request for the missing 2002 Uttar Pradesh result page (seat 403)
- IndiaStats.org SEO Audit 2026
- State Configuration System (StateConfig registry)
- push-db-schema.ts
- CrewAI ConstituencyFlow Pipeline
- assembly-map/page.tsx
- StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels)
- mark-baseline-migration-applied.mts
- Header/config.ts
- parse_summaries

## God Nodes (most connected - your core abstractions)
1. `next` - 121 edges
2. `payload` - 121 edges
3. `Card()` - 91 edges
4. `CardContent()` - 91 edges
5. `cn()` - 86 edges
6. `getPartyColor()` - 77 edges
7. `getServerSideURL()` - 60 edges
8. `lucide-react` - 58 edges
9. `trackClicked()` - 55 edges
10. `getStateBySlug()` - 46 edges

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

## Communities (138 total, 17 thin omitted)

### Community 0 - "analytics/index.ts"
Cohesion: 0.17
Nodes (22): BUTTON_NAMES, ButtonName, CONTENT_TYPES, ContentType, ERROR_SEVERITY, ERROR_TYPES, ErrorSeverity, ErrorType (+14 more)

### Community 1 - "getPartyColor"
Cohesion: 0.11
Nodes (52): GET(), getElectionAnalysis, ClosestMarginByPartyCard(), ContestIntensityCard(), DistrictDominanceCard(), DepositGauge(), LostDepositsCard(), PluralityWinnersCard() (+44 more)

### Community 2 - "AssemblyPageClient.tsx"
Cohesion: 0.06
Nodes (33): AllianceData, AssemblyData, AssemblyPageClient(), AssemblyPageClientProps, Candidate, CasteData, ElectionYear, formatNumber() (+25 more)

### Community 3 - "Payload Generated Types"
Cohesion: 0.03
Nodes (68): Alliance, AlliancesSelect, ArchiveBlock, ArchiveBlockSelect, AssembliesSelect, Assembly, Auth, AuthorsSelect (+60 more)

### Community 4 - "electionPredictions.ts"
Cohesion: 0.11
Nodes (27): GET(), revalidate, ElectionPredictionsListingPage(), generateMetadata(), Props, revalidate, PredictorRedirectPage(), Props (+19 more)

### Community 5 - "Runtime Package Dependencies"
Cohesion: 0.04
Nodes (51): dependencies, cross-env@^7.0.3, geist@^1.3.0, graphql@^16.8.2, html-to-image@1.11.13, leaflet@1.9.4, lucide-react@^0.378.0, @microsoft/clarity@1.0.2 (+43 more)

### Community 6 - "Payload Config and Collections"
Cohesion: 0.07
Nodes (26): payload, main(), anyone(), authenticated(), isAuthenticated, Alliances, Assemblies, Authors (+18 more)

### Community 7 - "Dev Package Dependencies"
Cohesion: 0.05
Nodes (55): description, devDependencies, autoprefixer@^10.4.19, copyfiles@^2.4.1, eslint@^9.16.0, eslint-config-next@15.4.7, @eslint/eslintrc@^3.2.0, jsdom@26.1.0 (+47 more)

### Community 8 - "node_modules_types_react_index_d"
Cohesion: 0.07
Nodes (47): recharts, GenderChart, PastWinningHistories, AllianceData, Assembly, CasteData, DistrictData, DistrictPageClient() (+39 more)

### Community 9 - "node_modules_types_react_index_d"
Cohesion: 0.08
Nodes (23): lucide-react, CasteData, CasteDemographicsClient(), renderCasteCell(), CasteDemographicsClientProps, RANK_COLORS, renderCasteCell(), CasteComparisonTableProps (+15 more)

### Community 10 - "XCardPreview.tsx"
Cohesion: 0.21
Nodes (47): Badge(), BlocSection(), cardBase, CardData, CASTE_COLORS, CasteSection(), cleanName(), deriveStats() (+39 more)

### Community 11 - "Layout and Select Controls"
Cohesion: 0.29
Nodes (9): HeaderClient(), HeaderClientProps, Header(), HeaderNav(), Header, useCommandPalette(), getCachedGlobal(), getGlobal() (+1 more)

### Community 12 - "ElectionResultsMap/index.tsx"
Cohesion: 0.18
Nodes (23): ElectionResultsMap(), flyToSeat(), handlePartyFilter(), ElectionResultsMapProps, getFeatureAssemblyId(), getPolygonCentroid(), MajorityBar(), MapContainer (+15 more)

### Community 13 - "AdSense Import Workflow"
Cohesion: 0.04
Nodes (44): concurrency, cancel-in-progress, group, description, required, type, ADSENSE_ACCOUNT, ADSENSE_IMPORT_START_DATE (+36 more)

### Community 14 - "openpanel.ts"
Cohesion: 0.15
Nodes (16): @openpanel/nextjs@1.5.4, @openpanel/nextjs, getOp(), isOpenPanelEnabled(), OPENPANEL_API_URL, OPENPANEL_CLIENT_ID, OPENPANEL_DNT_FILTER, OPENPANEL_OPTIONS (+8 more)

### Community 15 - "[pageNumber]/page.tsx"
Cohesion: 0.12
Nodes (22): PageClient(), PageClient(), dynamic, Page(), Args, PageClient(), generateMetadata(), Page() (+14 more)

### Community 16 - "AssemblyMap/index.tsx"
Cohesion: 0.10
Nodes (26): react-leaflet@5.0.0, react-leaflet, AssemblyMap(), getAssemblyId(), handleAssemblySearch(), onEachFeature(), styleFeature(), AssemblyMapProps (+18 more)

### Community 17 - "cn"
Cohesion: 0.05
Nodes (74): class-variance-authority@^0.7.0, clsx@^2.1.1, class-variance-authority, clsx, @payloadcms/plugin-form-builder, react-hook-form, metadata, XCardLayout() (+66 more)

### Community 18 - "MapInner.tsx"
Cohesion: 0.12
Nodes (20): ElectionResultsLoading(), StateLoading(), TamilNaduGeoJson, ElectionAnalysisMap, MapSkeleton(), acToId(), ConstituencyPopup(), ElectionAnalysisMapInner() (+12 more)

### Community 19 - "states/index.ts"
Cohesion: 0.13
Nodes (17): baseUrl, getHomePageData, HomePage(), metadata, GET(), getPagesSitemap, GET(), getPredictionsSitemap (+9 more)

### Community 20 - "Election Data Tables"
Cohesion: 0.12
Nodes (22): Booth, BoothsPageClient(), BoothsPageClientProps, AssemblyElectionData, CandidateData, columnHelper, ElectionDataTableResponse, PartyBadge() (+14 more)

### Community 21 - "getServerSideURL"
Cohesion: 0.09
Nodes (34): GET(), BoothPage(), generateMetadata(), Props, BoothsPage(), generateMetadata(), Props, revalidate (+26 more)

### Community 22 - "CMS Seed Data"
Cohesion: 0.11
Nodes (20): maxDuration, POST(), contactForm, contact(), ContactArgs, home(), HomeArgs, image1 (+12 more)

### Community 23 - "ElectionPredictionMap/index.tsx"
Cohesion: 0.11
Nodes (24): ElectionPredictionMap(), toggleHighlight(), ElectionPredictionMapProps, ForecastBar(), getDisplayText(), getFeatureAssemblyId(), getPolygonCentroid(), HighlightFilter (+16 more)

### Community 24 - "Rich Text and Links"
Cohesion: 0.14
Nodes (25): ArchiveBlock(), BannerBlock(), Props, CallToActionBlock(), ContentBlock(), FormBlock(), MediaBlock(), Props (+17 more)

### Community 25 - "Multi-State Design Specs"
Cohesion: 0.08
Nodes (25): Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation), formatNumber Shared Utility (Indian compact notation), getEnglishName Bilingual Name Utility, getServerSideURL Replaces Inline baseUrl, Phase 3 Performance (OG asset caching, Cache-Control, DB-level filtering), Codebase Cleanup Implementation Plan, Skeleton and SectionAccent UI Primitives, [stateSlug] error.tsx and loading.tsx Resilience (+17 more)

### Community 26 - "JsonLd.tsx"
Cohesion: 0.10
Nodes (28): AboutPage(), baseUrl, formatNumber(), getStats(), metadata, baseUrl, metadata, MethodologyPage() (+20 more)

### Community 27 - "trackViewed"
Cohesion: 0.20
Nodes (14): Common Properties (all `trackViewed` calls), Content Views, Page Views, `trackViewed`, trackViewed(), ViewedEvent, setPageContext(), formatNumber() (+6 more)

### Community 28 - "Batch Blog Seeding"
Cohesion: 0.16
Nodes (19): BlogPostSeed, bulletList(), heading(), LexicalNode, listItem(), paragraph(), richText(), text() (+11 more)

### Community 29 - "Wikipedia Scraper Agents"
Cohesion: 0.14
Nodes (7): make_detail_agent(), make_list_agent(), fetch_one(), fetch_wikipedia_wikitext(), fetch_wikitext(), search_and_fetch_wikipedia(), search_wikipedia_title()

### Community 30 - "[slug]/page.tsx"
Cohesion: 0.16
Nodes (16): Args, PageClient(), dynamic, generateMetadata(), Post(), queryPostBySlug, RelatedPosts(), RelatedPostsProps (+8 more)

### Community 31 - "Docker Build Workflow Steps"
Cohesion: 0.09
Nodes (23): with, build-args, cache-from, cache-to, context, filters, ignore-versions, images (+15 more)

### Community 32 - "Multi-State Fix Verification Report"
Cohesion: 0.05
Nodes (37): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Backend Verification ✅, API Calls with stateCode ✅, Backward Compatibility ✅, Code Verification ✅ (+29 more)

### Community 33 - "next"
Cohesion: 0.09
Nodes (22): GET(), getAlliances, GET(), getBooths, CasteDataResult, GET(), getCasteData, buildElectionInsights() (+14 more)

### Community 34 - "getStateByCode"
Cohesion: 0.05
Nodes (38): compat, __dirname, eslintConfig, __filename, generateRoutingMap(), stateCodeToSlug(), _fontBold, _fontRegular (+30 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+14 more)

### Community 36 - "Legacy Deploy Workflow"
Cohesion: 0.09
Nodes (21): environment, name, runs-on, steps, GH_TOKEN, VERSION, version, jobs (+13 more)

### Community 37 - "electionResults.ts"
Cohesion: 0.16
Nodes (18): buildDataset(), buildTallies(), DISTRICTS, DUMMY_RESULTS, ElectionResultsDataset, generateResult(), r(), NAMES (+10 more)

### Community 38 - "Code/Component.tsx"
Cohesion: 0.29
Nodes (6): Code(), Props, CodeBlock(), CodeBlockProps, Props, CopyButton()

### Community 39 - "Wiki Flow State Models"
Cohesion: 0.14
Nodes (5): _parse_constituency_data(), ConstituencyRecord, ElectionResult, WikidataItem, WikiFlowState

### Community 40 - "Docker Compose Services"
Cohesion: 0.10
Nodes (20): driver, command, image, logging, ports, volumes, command, depends_on (+12 more)

### Community 41 - "Payload Plugins"
Cohesion: 0.11
Nodes (15): @payloadcms/plugin-nested-docs@3.68.4, @payloadcms/plugin-redirects@3.68.4, @payloadcms/plugin-search@3.68.4, @payloadcms/storage-azure@3.68.4, @payloadcms/storage-s3@3.68.4, @payloadcms/plugin-nested-docs, @payloadcms/plugin-redirects, @payloadcms/plugin-search (+7 more)

### Community 42 - "Wikitext Parsing"
Cohesion: 0.16
Nodes (8): _clean(), extract_election_years_from_text(), extract_links(), extract_plain_text(), parse_constituency_infobox(), parse_constituency_list_table(), parse_infobox(), parse_wikitable_rows()

### Community 44 - "Package Scripts"
Cohesion: 0.09
Nodes (22): scripts, build, dev, dev:next, dev:prod, eci:push, generate:importmap, generate:types (+14 more)

### Community 45 - "trackClicked"
Cohesion: 0.12
Nodes (25): html-to-image, trackClicked(), getPageContext(), ElectionDataPage(), metadata, handleDistrictSelect(), handleAssemblySelect(), handleDirectAssemblySelect() (+17 more)

### Community 46 - "Posts/index.ts"
Cohesion: 0.13
Nodes (14): @payloadcms/plugin-seo@3.68.4, @payloadcms/plugin-seo, authenticatedOrPublished(), Banner, Code, MediaBlock, populateAuthors(), revalidateDelete() (+6 more)

### Community 47 - "ECI Live Results Scraper"
Cohesion: 0.13
Nodes (11): playwright@1.56.1, playwright, Candidate, ConstResult, PARTY_NAME_MAP, require, yearArg, main() (+3 more)

### Community 48 - "Media Components and Heroes"
Cohesion: 0.22
Nodes (7): ImageMedia(), Props, VideoMedia(), cssVariables, image3, Media, getMediaUrl()

### Community 49 - "stateCodeToSlug"
Cohesion: 0.23
Nodes (10): next-sitemap, GET(), getAssembliesSitemap, GET(), getDistrictsSitemap, GET(), getPostsSitemap, generateStaticParams() (+2 more)

### Community 50 - "AdSense to OpenPanel Script"
Cohesion: 0.17
Nodes (14): args, catchUp, dateArg, dates, env(), github(), importDay(), loadState() (+6 more)

### Community 51 - "X Post Test Script"
Cohesion: 0.12
Nodes (13): appClient, args, assemblyId, assemblyIdx, __dirname, DISTRICT_MAP, districtId, dryRun (+5 more)

### Community 52 - "node_modules_types_react_index_d_usestate"
Cohesion: 0.10
Nodes (15): Props, ParsedFile, PredictorOption, addRecentSearch(), categoryConfig, clearRecentSearches(), handleClearRecent(), CommandPaletteProps (+7 more)

### Community 53 - "Pages/index.ts"
Cohesion: 0.11
Nodes (21): @payloadcms/richtext-lexical, Archive, CallToAction, columnFields, Content, FormBlock, revalidateDelete(), revalidatePage() (+13 more)

### Community 55 - "shadcn Components Config"
Cohesion: 0.14
Nodes (13): aliases, components, utils, rsc, $schema, style, tailwind, baseColor (+5 more)

### Community 56 - "seed-up-data.mts"
Cohesion: 0.20
Nodes (10): ALLIANCES, __dirname, DISTRICT_RENAME, DISTRICT_ZONE, getZoneId(), getZoneName(), main(), normalizeDistrictName() (+2 more)

### Community 57 - "[acNo]/page.tsx"
Cohesion: 0.17
Nodes (19): dynamicParams, FormerSeatPage(), generateMetadata(), Props, resolve(), revalidate, fmt(), FormerSeatView() (+11 more)

### Community 58 - "Multi-State Implementation Issues - Deep Dive Analysis"
Cohesion: 0.06
Nodes (32): 1. **Assembly Detail Page** ✅, 1. **AssemblyMap Component** ❌ CRITICAL, 2. **Dashboard Page** ✅, 2. **ElectionInsightsPanel Component** ❌ MODERATE, 3. **CasteDemographicsClient** ❌ MODERATE, 3. **District Page** ✅, 4. **BoothsPageClient** ❌ MODERATE, 5. **BoothPageClient** ❌ LOW (Likely OK) (+24 more)

### Community 59 - "CLAUDE.md Project Guide"
Cohesion: 0.18
Nodes (10): AGENTS.md Agent Operating Notes, Verification Gotchas (no typecheck script, lint ignored in build, e2e port mismatch), Election Database Schema, CLAUDE.md Project Guide, Live Election Counting Workflow, PayloadCMS Collections, Slug Redirect Middleware, Supabase Data Migration (+2 more)

### Community 61 - "SEO Blog Expansion Plan"
Cohesion: 0.17
Nodes (11): Shared Lexical richText Helpers and BlogPostSeed, Pexels Hero Image Script, TN + UP SEO Blog Post Expansion Implementation Plan, seed-blog-posts-batch2 Seed Script, TN + UP SEO Blog Post Expansion Design, 2026 Tamil Nadu Result: TVK 108 Seats, Short of 118 Majority, ads.txt Google AdSense Seller Authorization, llms.txt IndiaStats.org Overview (+3 more)

### Community 62 - "Before/After Comparison - Multi-State Fix"
Cohesion: 0.06
Nodes (31): After ✅, After ✅, After ✅, After ✅, After ✅, After Fix ✅, AssemblyMap - Election Results API Call, AssemblyMap - Election Year Dropdown (+23 more)

### Community 63 - "Initial Blog Seeding"
Cohesion: 0.17
Nodes (9): dotenv@16.4.7, dotenv, TARGET_SLUGS, bulletList(), heading(), LexicalNode, listItem(), posts (+1 more)

### Community 64 - "events/index.ts"
Cohesion: 0.25
Nodes (18): AssemblyComparedProperties, AssemblyViewedProperties, ButtonClickedProperties, ElectionYearSelectedProperties, ErrorOccurredProperties, EventHandler, EventProperties, LinkClickedProperties (+10 more)

### Community 65 - "importMap.js"
Cohesion: 0.11
Nodes (12): @payloadcms/ui, importMap, Args, Args, Args, ImportPredictions(), BeforeDashboard(), SeedButton() (+4 more)

### Community 66 - "Wikidata Queries"
Cohesion: 0.27
Nodes (3): query_constituencies(), _title_to_name(), start

### Community 67 - "Schema Migration Job"
Cohesion: 0.18
Nodes (10): env, IMAGE_NAME, REGISTRY, jobs, migrate-schema, if, name, needs (+2 more)

### Community 68 - "Deploy Workflow Steps"
Cohesion: 0.27
Nodes (11): steps, steps, steps, steps, continue-on-error, id, name, run (+3 more)

### Community 69 - "AdSense OAuth Script"
Cohesion: 0.18
Nodes (7): client, code, openPanel, { refresh_token: refreshToken }, server, state, verifier

### Community 70 - "(frontend)/layout.tsx"
Cohesion: 0.13
Nodes (13): baseUrl, metadata, metadata, RootLayout(), baseUrl, metadata, AdminBar(), collectionLabels (+5 more)

### Community 71 - "HeaderTheme/index.tsx"
Cohesion: 0.15
Nodes (17): ClarityProvider(), GTMProvider(), ContextType, HeaderThemeContext, HeaderThemeProvider(), initialContext, Providers(), initialContext (+9 more)

### Community 72 - "layout.ts"
Cohesion: 0.06
Nodes (49): AssemblyElectionData, buildElectionDataTable(), CandidateData, ElectionDataTableResponse, GET(), getElectionDataTable, getElectionYears, AlluvialColumn() (+41 more)

### Community 73 - "extract_2017.py"
Cohesion: 0.11
Nodes (14): clean_name(), integer(), main(), one(), stat(), norm(), parse_summary_pdf(), parse_summary_sheet() (+6 more)

### Community 74 - "Deploy Job Permissions"
Cohesion: 0.20
Nodes (10): environment, if, name, needs, permissions, runs-on, deploy, permissions (+2 more)

### Community 75 - "[pageSlug]/page.tsx"
Cohesion: 0.12
Nodes (22): Args, dynamic, generateMetadata(), Page(), queryPageBySlug, RenderBlocks(), LivePreviewListener(), PayloadRedirects() (+14 more)

### Community 76 - "card.tsx"
Cohesion: 0.10
Nodes (32): Booth, BoothPageClient(), BoothPageClientProps, AllianceSeat, AllianceSummary(), AllianceSummaryProps, AssemblySearch(), Assembly (+24 more)

### Community 77 - "Build and Push Job"
Cohesion: 0.22
Nodes (9): if, name, needs, outputs, runs-on, build-and-push, image_digest, image_tag (+1 more)

### Community 78 - "Multi-State Implementation Fix Summary"
Cohesion: 0.08
Nodes (25): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Layer Summary, Build Test, Changes Made, Components Not Requiring Changes ✅ (+17 more)

### Community 79 - "dashboard/page.tsx"
Cohesion: 0.19
Nodes (14): AssemblyData, DashboardClient(), DashboardClientProps, EXPLORE_CARDS, SnapshotResult, computeElectionSnapshot(), DashboardPage(), generateMetadata() (+6 more)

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
Cohesion: 0.14
Nodes (22): metadata, SharePage(), BASE_URL, CHANNEL_META, CopiedState, CopyButton(), DESTINATION_PAGES, Friend (+14 more)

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

### Community 92 - "Authors Schema Fix"
Cohesion: 0.33
Nodes (4): postgres@3.4.9, postgres, connectionString, sql

### Community 93 - "Workflow Change Detection"
Cohesion: 0.40
Nodes (5): name, outputs, runs-on, changes, app

### Community 94 - "Workflow Triggers"
Cohesion: 0.40
Nodes (5): on, push, workflow_dispatch, branches, paths

### Community 96 - "next"
Cohesion: 0.11
Nodes (11): next, baseUrl, metadata, StateLayout(), StateLayoutProps, StatePage(), StatePageProps, StateProvider() (+3 more)

### Community 97 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 98 - "extract_2002.py"
Cohesion: 0.22
Nodes (5): main(), parse_summaries(), grab(), numbers(), result()

### Community 99 - "Update Predictor API"
Cohesion: 0.50
Nodes (4): maxDuration, normalizeImagePath(), POST(), UpdatePredictorBody

### Community 100 - "parse_summaries"
Cohesion: 0.83
Nodes (4): parse_summaries(), grab(), one(), result()

### Community 101 - "X Daily Post - Sequential Template Implementation"
Cohesion: 0.13
Nodes (14): Automated Schedule (Can be enabled), Card URLs, Environment Variables, Example Posting Sequence, Future Enhancements, How It Works, Implementation Details, Overview (+6 more)

### Community 103 - "engines"
Cohesion: 0.67
Nodes (3): engines, node, pnpm

### Community 114 - "@payloadcms/next"
Cohesion: 0.11
Nodes (13): nextConfig, @payloadcms/next@3.68.4, redirects(), @payloadcms/next, GET, OPTIONS, POST, DELETE (+5 more)

### Community 115 - "Election Predictions Implementation"
Cohesion: 0.15
Nodes (12): Collection Design, Commands, Current Imported Dataset, `election-predictions`, Election Predictions Implementation, Files Added, Future Imports, Import Script (+4 more)

### Community 116 - "Analytics Events Reference"
Cohesion: 0.15
Nodes (14): Analytics Events Reference, Assembly Interactions, Common Properties (all `trackClicked` calls), Common Properties (all `trackImpression` calls), Examples, Search Interactions, `trackClicked`, `trackImpression` (+6 more)

### Community 117 - "import-predictions/route.ts"
Cohesion: 0.29
Nodes (9): ImportRequestBody, maxDuration, POST(), importPredictions(), ImportPredictionsInput, ImportPredictionsResult, normalizeImagePath(), normalizeText() (+1 more)

### Community 118 - "check_form20.py"
Cohesion: 0.22
Nodes (6): add_columns(), candidate_blocks(), candidate_rows(), main(), match(), number()

### Community 119 - "tracker.ts"
Cohesion: 0.14
Nodes (15): currentPageContext, identify(), normalizeProperties(), providers, registerProvider(), setUserProperties(), trackWithLegacyProviders(), Window (+7 more)

### Community 120 - "[assemblyId]/route.ts"
Cohesion: 0.19
Nodes (12): buildAssemblyInfo(), GET(), getAssemblyInfo, buildBooth(), GET(), getBooth, RouteParams, buildMapStats() (+4 more)

### Community 121 - "formerSeatMap.ts"
Cohesion: 0.21
Nodes (10): getCurrentSeatLink(), byCurrent, byFormer, currentSeatForFormer(), entries, formerSeatFor(), FormerSeatLink, FormerSeatMatch (+2 more)

### Community 122 - "seed-up-election-history.mts"
Cohesion: 0.24
Nodes (8): args, CsvRow, __dirname, dryRun, main(), normalizeParty(), PARTY_MAP, readCsv()

### Community 123 - "former-constituencies/[year]/page.tsx"
Cohesion: 0.25
Nodes (8): dynamicParams, FormerConstituenciesPage(), generateMetadata(), Props, resolve(), revalidate, FormerSeatRow, FormerSeatsTable()

### Community 124 - "build_seat_map.py"
Cohesion: 0.36
Nodes (4): load(), main(), norm(), spell()

### Community 125 - "seed-up-election-history-historical.mts"
Cohesion: 0.25
Nodes (7): args, __dirname, dryRun, ExtractedRow, loadYear(), main(), YEARS

### Community 126 - "import-election-predictions.mts"
Cohesion: 0.32
Nodes (6): importSpec, main(), normalizeImagePath(), normalizeText(), RawPredictionFile, RawPredictionRecord

### Community 127 - "seed-blog-post-images.mts"
Cohesion: 0.43
Nodes (6): downloadImage(), main(), mimeToExt(), PixabayHit, POST_QUERIES, searchPixabay()

### Community 128 - "Request for the missing 2002 Uttar Pradesh result page (seat 403)"
Cohesion: 0.40
Nodes (4): Draft text, Request for the missing 2002 Uttar Pradesh result page (seat 403), What is missing, Where to ask

### Community 129 - "IndiaStats.org SEO Audit 2026"
Cohesion: 0.25
Nodes (8): Analytics Event System (src/analytics), GEO / AI Search Readiness, Thin Blog Content and Missing Authors (E-E-A-T), Core Web Vitals Performance Fixes, IndiaStats.org SEO Audit 2026, GA4 Double-firing Fix (GTM only), Server-rendered JSON-LD Structured Data, Sitemap Fixes (districtId mapping, lastmod)

### Community 130 - "State Configuration System (StateConfig registry)"
Cohesion: 0.25
Nodes (4): AI-generated Descriptions via AWS Bedrock, Adding a New State Guide, State Assembly GeoJSON Asset, State Config File Layer

### Community 131 - "push-db-schema.ts"
Cohesion: 0.38
Nodes (5): terraform-deploy.yml Deploy Pipeline (AGENTS.md account), Deployment via GHCR and dculus-infra, fixMissingSerialSequences(), fixOrphanedLockRels(), pushSchema()

### Community 132 - "CrewAI ConstituencyFlow Pipeline"
Cohesion: 0.29
Nodes (7): CrewAI ConstituencyFlow Pipeline, Plan: CrewAI Wikipedia Constituency Extractor, Gemma 4 via Local Ollama, MediaWiki Wikitext Fetch and mwparserfromhell Parsing, Scraper Pipeline (fetch, parse, normalize, validate, seed), Data Scraper README (Wikipedia to State Data), Collection to Wikipedia Source Mapping

### Community 133 - "assembly-map/page.tsx"
Cohesion: 0.38
Nodes (6): AssemblyMapPage(), generateMetadata(), getCasteData(), getMapStats(), Props, revalidate

### Community 134 - "StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels)"
Cohesion: 0.33
Nodes (5): Remove Hardcoded State/Party Data Plan, historyStartYear Replaces Hardcoded 1977 Filters, partyColors.ts Delegation to State Config, StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels), XCardPreview Config-driven Refactor

### Community 137 - "parse_summaries"
Cohesion: 1.00
Nodes (3): parse_summaries(), grab(), one()

## Ambiguous Edges - Review These
- `Public PayloadCMS REST API` → `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`  [AMBIGUOUS]
  public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **31 isolated node(s):** `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)`, `formatNumber Shared Utility (Indian compact notation)`, `getEnglishName Bilingual Name Utility` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1105 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `getPartyColor`, `AssemblyPageClient.tsx`, `electionPredictions.ts`, `Runtime Package Dependencies`, `Payload Config and Collections`, `Dev Package Dependencies`, `assembly-map/page.tsx`, `node_modules_types_react_index_d`, `node_modules_types_react_index_d`, `Layout and Select Controls`, `ElectionResultsMap/index.tsx`, `Header/config.ts`, `[pageNumber]/page.tsx`, `AssemblyMap/index.tsx`, `cn`, `MapInner.tsx`, `states/index.ts`, `Election Data Tables`, `getServerSideURL`, `CMS Seed Data`, `ElectionPredictionMap/index.tsx`, `Rich Text and Links`, `JsonLd.tsx`, `trackViewed`, `[slug]/page.tsx`, `next`, `getStateByCode`, `Payload Plugins`, `trackClicked`, `Posts/index.ts`, `Media Components and Heroes`, `stateCodeToSlug`, `node_modules_types_react_index_d_usestate`, `Pages/index.ts`, `[acNo]/page.tsx`, `importMap.js`, `(frontend)/layout.tsx`, `layout.ts`, `[pageSlug]/page.tsx`, `card.tsx`, `dashboard/page.tsx`, `SharePageClient.tsx`, `Update Predictor API`, `import-predictions/route.ts`, `[assemblyId]/route.ts`, `former-constituencies/[year]/page.tsx`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **What connects `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPartyColor` be split into smaller, more focused modules?**
  _Cohesion score 0.10632911392405063 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `Package Scripts` to `Wikidata Queries`, `Dev Package Dependencies`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `AssemblyPageClient.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05919661733615222 - nodes in this community are weakly interconnected._
- **Why does `start` connect `Wikidata Queries` to `Package Scripts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Public PayloadCMS REST API` and `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._