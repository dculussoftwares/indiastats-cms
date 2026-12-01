# Graph Report - indiastats-cms  (2026-12-01)

## Corpus Check
- 471 files · ~886,750 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 72 file(s) not represented in the graph (top: .xls 31, .csv 21, (none) 7)

## Summary
- 2789 nodes · 7044 edges · 124 communities (107 shown, 17 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 114 edges (avg confidence: 0.87)
- Token cost: 310,324 input · 0 output

## Graph Freshness
- Built from commit: `1e652d62`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Analytics Event Tracking
- getPartyColor
- AssemblyPageClient.tsx
- Payload Generated Types
- electionPredictions.ts
- Runtime Package Dependencies
- Payload Config and Collections
- Dev Package Dependencies
- node_modules_types_react_index_d
- Posts and Search Pages
- XCardPreview.tsx
- Layout and Select Controls
- ElectionPredictionMap/index.tsx
- AdSense Import Workflow
- Command Palette and Theme
- Assembly OG Images
- AssemblyMap/index.tsx
- Form Block Fields
- MapInner.tsx
- URL and Metadata Utilities
- Election Data Tables
- getStateBySlug
- CMS Seed Data
- Pagination and Dialog UI
- Rich Text and Links
- Multi-State Design Specs
- JsonLd.tsx
- UTM and Share Page
- Batch Blog Seeding
- Wikipedia Scraper Agents
- [slug]/page.tsx
- Docker Build Workflow Steps
- Multi-State Fix Verification Report
- election-data-table/route.ts
- State Config Registry
- TypeScript Config
- Legacy Deploy Workflow
- Posts Collection Hooks
- Code/Component.tsx
- Wiki Flow State Models
- Docker Compose Services
- Payload Plugins
- Wikitext Parsing
- seed-blog-post-images.mts
- Package Scripts
- trackClicked
- VoteTransferChart/index.tsx
- ECI Live Results Scraper
- Media Components and Heroes
- (home)/page.tsx
- AdSense to OpenPanel Script
- X Post Test Script
- Collection Access Control
- Link Fields
- election-results Route Uses stateConfig.electionYears
- shadcn Components Config
- UP Data Seeding
- [pageSlug]/page.tsx
- Multi-State Implementation Issues - Deep Dive Analysis
- CLAUDE.md Project Guide
- Wiki Flow Orchestration
- SEO Blog Expansion Plan
- Before/After Comparison - Multi-State Fix
- Initial Blog Seeding
- Prediction Import Script
- importMap.js
- Wikidata Queries
- Schema Migration Job
- Deploy Workflow Steps
- AdSense OAuth Script
- UP Election History Seeding
- node_modules_types_react_index_d_useeffect
- layout.ts
- extract_2017.py
- Deploy Job Permissions
- ImportPredictions/index.tsx
- SeatFlipSankey/index.tsx
- Build and Push Job
- Multi-State Implementation Fix Summary
- UP Historical History Seeding
- ci.yml
- Uttar Pradesh Data Availability Report
- Remotion Reel Video
- Vitest Test Setup
- load-up-test-db.mts
- main
- Client Analytics SDKs
- Tailwind Config
- Analytics Standardization - Implementation Complete ✅
- Election Prediction Page
- re
- Deploy Environment Variables
- Authors Schema Fix
- Workflow Change Detection
- Workflow Triggers
- Database Baseline Migration
- Next.js Config and Redirects
- Prettier Config
- extract_2002.py
- Update Predictor API
- extract_2007.py
- X Daily Post - Sequential Template Implementation
- fetch()
- engines
- dev.sh
- environment.d.ts
- postcss.config.js
- constituency-wiki-flow
- Hex Key Text File (6dee7159...)
- assembly-map/page.tsx
- Election Predictions Implementation
- election-results/page.tsx
- QuickViewContent.tsx
- check_form20.py
- clarityTracking.ts
- Analytics Events Reference
- about/page.tsx
- mark-baseline-migration-applied.mts
- assign-author.mts

## God Nodes (most connected - your core abstractions)
1. `payload` - 119 edges
2. `next` - 116 edges
3. `Card()` - 91 edges
4. `CardContent()` - 91 edges
5. `cn()` - 86 edges
6. `getPartyColor()` - 71 edges
7. `getServerSideURL()` - 60 edges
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

## Communities (124 total, 17 thin omitted)

### Community 0 - "Analytics Event Tracking"
Cohesion: 0.07
Nodes (56): Common Properties (all `trackClicked` calls), Common Properties (all `trackImpression` calls), `trackImpression`, BUTTON_NAMES, ButtonName, CONTENT_TYPES, ContentType, ERROR_SEVERITY (+48 more)

### Community 1 - "getPartyColor"
Cohesion: 0.12
Nodes (40): lucide-react, ClosestMarginByPartyCard(), ContestIntensityCard(), DistrictDominanceCard(), DepositGauge(), LostDepositsCard(), PluralityWinnersCard(), RunnerUpCard() (+32 more)

### Community 2 - "AssemblyPageClient.tsx"
Cohesion: 0.08
Nodes (33): AllianceData, AssemblyData, AssemblyPageClient(), AssemblyPageClientProps, Candidate, CasteData, ElectionYear, formatNumber() (+25 more)

### Community 3 - "Payload Generated Types"
Cohesion: 0.03
Nodes (66): Alliance, AlliancesSelect, ArchiveBlockSelect, AssembliesSelect, Assembly, Auth, AuthorsSelect, Booth (+58 more)

### Community 4 - "electionPredictions.ts"
Cohesion: 0.12
Nodes (23): GET(), revalidate, ElectionPredictionsListingPage(), generateMetadata(), Props, revalidate, PredictorRedirectPage(), Props (+15 more)

### Community 5 - "Runtime Package Dependencies"
Cohesion: 0.04
Nodes (56): dependencies, class-variance-authority@^0.7.0, cross-env@^7.0.3, graphql@^16.8.2, html-to-image@1.11.13, leaflet@1.9.4, lucide-react@^0.378.0, next@15.4.10 (+48 more)

### Community 6 - "Payload Config and Collections"
Cohesion: 0.08
Nodes (18): payload, main(), Alliances, Assemblies, Booths, CasteCensus, Districts, ElectionHistory (+10 more)

### Community 7 - "Dev Package Dependencies"
Cohesion: 0.05
Nodes (49): description, devDependencies, autoprefixer@^10.4.19, copyfiles@^2.4.1, eslint@^9.16.0, eslint-config-next@15.4.7, @eslint/eslintrc@^3.2.0, jsdom@26.1.0 (+41 more)

### Community 8 - "node_modules_types_react_index_d"
Cohesion: 0.06
Nodes (66): recharts, Booth, BoothPageClient(), BoothPageClientProps, AllianceData, Assembly, CasteData, DistrictData (+58 more)

### Community 9 - "Posts and Search Pages"
Cohesion: 0.10
Nodes (25): clsx@^2.1.1, clsx, PageClient(), dynamic, Page(), Args, PageClient(), generateMetadata() (+17 more)

### Community 10 - "XCardPreview.tsx"
Cohesion: 0.13
Nodes (66): generateStaticParams(), Badge(), BlocSection(), cardBase, CardData, CASTE_COLORS, CasteSection(), cleanName() (+58 more)

### Community 11 - "Layout and Select Controls"
Cohesion: 0.12
Nodes (23): geist@^1.3.0, geist, metadata, RootLayout(), AdminBar(), collectionLabels, Title(), Logo() (+15 more)

### Community 12 - "ElectionPredictionMap/index.tsx"
Cohesion: 0.06
Nodes (61): react-leaflet, ElectionPredictionMap(), toggleHighlight(), ElectionPredictionMapProps, ForecastBar(), getDisplayText(), getFeatureAssemblyId(), getPolygonCentroid() (+53 more)

### Community 13 - "AdSense Import Workflow"
Cohesion: 0.04
Nodes (44): concurrency, cancel-in-progress, group, description, required, type, ADSENSE_ACCOUNT, ADSENSE_IMPORT_START_DATE (+36 more)

### Community 14 - "Command Palette and Theme"
Cohesion: 0.08
Nodes (32): @openpanel/nextjs@1.5.4, @openpanel/nextjs, getOp(), isOpenPanelEnabled(), OPENPANEL_API_URL, OPENPANEL_CLIENT_ID, OPENPANEL_DNT_FILTER, OPENPANEL_OPTIONS (+24 more)

### Community 15 - "Assembly OG Images"
Cohesion: 0.08
Nodes (22): generateRoutingMap(), stateCodeToSlug(), _fontBold, _fontRegular, GET(), revalidate, runtime, _fontBold (+14 more)

### Community 16 - "AssemblyMap/index.tsx"
Cohesion: 0.09
Nodes (26): NotFound(), AssemblyMap(), getAssemblyId(), handleAssemblySearch(), onEachFeature(), styleFeature(), AssemblyMapProps, CASTE_COLORS (+18 more)

### Community 17 - "Form Block Fields"
Cohesion: 0.15
Nodes (29): @payloadcms/plugin-form-builder, react-hook-form, Checkbox(), Country(), countryOptions, Email(), Error(), Message() (+21 more)

### Community 18 - "MapInner.tsx"
Cohesion: 0.22
Nodes (12): TamilNaduGeoJson, ElectionAnalysisMap, MapSkeleton(), acToId(), ConstituencyPopup(), ElectionAnalysisMapInner(), ElectionAnalysisMapProps, GeoLayer() (+4 more)

### Community 19 - "URL and Metadata Utilities"
Cohesion: 0.09
Nodes (26): next, next-sitemap, baseUrl, metadata, baseUrl, metadata, GET(), getAssembliesSitemap (+18 more)

### Community 20 - "Election Data Tables"
Cohesion: 0.13
Nodes (23): Booth, BoothsPageClient(), BoothsPageClientProps, AssemblyElectionData, CandidateData, columnHelper, handleExport(), ElectionDataTableResponse (+15 more)

### Community 21 - "getStateBySlug"
Cohesion: 0.11
Nodes (20): BoothPage(), generateMetadata(), Props, BoothsPage(), generateMetadata(), generateStaticParams(), Props, revalidate (+12 more)

### Community 22 - "CMS Seed Data"
Cohesion: 0.11
Nodes (19): maxDuration, POST(), contactForm, contact(), ContactArgs, home(), HomeArgs, image1 (+11 more)

### Community 23 - "Pagination and Dialog UI"
Cohesion: 0.10
Nodes (32): renderCasteCell(), metadata, XCardLayout(), renderCasteCell(), Pagination(), QuickViewContent, TwitterCardModal(), TwitterCardModalProps (+24 more)

### Community 24 - "Rich Text and Links"
Cohesion: 0.11
Nodes (29): ArchiveBlock(), BannerBlock(), Props, CallToActionBlock(), ContentBlock(), MediaBlock(), Props, blockComponents (+21 more)

### Community 25 - "Multi-State Design Specs"
Cohesion: 0.08
Nodes (25): Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation), formatNumber Shared Utility (Indian compact notation), getEnglishName Bilingual Name Utility, getServerSideURL Replaces Inline baseUrl, Phase 3 Performance (OG asset caching, Cache-Control, DB-level filtering), Codebase Cleanup Implementation Plan, Skeleton and SectionAccent UI Primitives, [stateSlug] error.tsx and loading.tsx Resilience (+17 more)

### Community 26 - "JsonLd.tsx"
Cohesion: 0.08
Nodes (36): AssemblyPage(), generateMetadata(), generateStaticParams(), _getAssemblyData(), getAssemblyData(), PageProps, revalidate, computeElectionSnapshot() (+28 more)

### Community 27 - "UTM and Share Page"
Cohesion: 0.08
Nodes (38): Common Properties (all `trackViewed` calls), Content Views, Page Views, `trackViewed`, trackViewed(), ViewedEvent, setPageContext(), formatNumber() (+30 more)

### Community 28 - "Batch Blog Seeding"
Cohesion: 0.16
Nodes (19): BlogPostSeed, bulletList(), heading(), LexicalNode, listItem(), paragraph(), richText(), text() (+11 more)

### Community 29 - "Wikipedia Scraper Agents"
Cohesion: 0.14
Nodes (7): make_detail_agent(), make_list_agent(), fetch_one(), fetch_wikipedia_wikitext(), fetch_wikitext(), search_and_fetch_wikipedia(), search_wikipedia_title()

### Community 30 - "[slug]/page.tsx"
Cohesion: 0.14
Nodes (18): Args, PageClient(), dynamic, generateMetadata(), Post(), queryPostBySlug, AdSlot(), AdSlotProps (+10 more)

### Community 31 - "Docker Build Workflow Steps"
Cohesion: 0.09
Nodes (23): with, build-args, cache-from, cache-to, context, filters, ignore-versions, images (+15 more)

### Community 32 - "Multi-State Fix Verification Report"
Cohesion: 0.05
Nodes (37): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Backend Verification ✅, API Calls with stateCode ✅, Backward Compatibility ✅, Code Verification ✅ (+29 more)

### Community 33 - "election-data-table/route.ts"
Cohesion: 0.06
Nodes (46): GET(), getAlliances, buildAssemblyInfo(), GET(), getAssemblyInfo, buildBooth(), GET(), getBooth (+38 more)

### Community 34 - "State Config Registry"
Cohesion: 0.14
Nodes (16): GET(), SearchResult, SearchResults, HomePageClientProps, baseUrl, metadata, MethodologyPage(), StateContextValue (+8 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+14 more)

### Community 36 - "Legacy Deploy Workflow"
Cohesion: 0.09
Nodes (21): environment, name, runs-on, steps, GH_TOKEN, VERSION, version, jobs (+13 more)

### Community 37 - "Posts Collection Hooks"
Cohesion: 0.09
Nodes (23): @payloadcms/richtext-lexical, authenticatedOrPublished(), Archive, Banner, CallToAction, Code, columnFields, Content (+15 more)

### Community 38 - "Code/Component.tsx"
Cohesion: 0.31
Nodes (6): Code(), Props, CodeBlock(), CodeBlockProps, Props, CopyButton()

### Community 39 - "Wiki Flow State Models"
Cohesion: 0.13
Nodes (5): _parse_constituency_data(), ConstituencyRecord, ElectionResult, WikidataItem, WikiFlowState

### Community 40 - "Docker Compose Services"
Cohesion: 0.10
Nodes (20): driver, command, image, logging, ports, volumes, command, depends_on (+12 more)

### Community 41 - "Payload Plugins"
Cohesion: 0.17
Nodes (9): @payloadcms/plugin-search@3.68.4, @payloadcms/storage-azure@3.68.4, @payloadcms/plugin-search, @payloadcms/storage-azure, revalidateRedirects(), generateURL(), plugins, beforeSyncWithSearch() (+1 more)

### Community 42 - "Wikitext Parsing"
Cohesion: 0.16
Nodes (8): _clean(), extract_election_years_from_text(), extract_links(), extract_plain_text(), parse_constituency_infobox(), parse_constituency_list_table(), parse_infobox(), parse_wikitable_rows()

### Community 43 - "seed-blog-post-images.mts"
Cohesion: 0.43
Nodes (6): downloadImage(), main(), mimeToExt(), PixabayHit, POST_QUERIES, searchPixabay()

### Community 44 - "Package Scripts"
Cohesion: 0.09
Nodes (22): scripts, build, dev, dev:next, dev:prod, eci:push, generate:importmap, generate:types (+14 more)

### Community 45 - "trackClicked"
Cohesion: 0.11
Nodes (30): html-to-image, trackClicked(), getPageContext(), ElectionDataPage(), metadata, AssemblyData, DashboardClient(), DashboardClientProps (+22 more)

### Community 46 - "VoteTransferChart/index.tsx"
Cohesion: 0.14
Nodes (14): renderCenterLabel(), MapStats, MapStatsDashboard(), MapStatsDashboardProps, QuickStat, StatCard(), StatCardProps, AlluvialColumn() (+6 more)

### Community 47 - "ECI Live Results Scraper"
Cohesion: 0.13
Nodes (11): playwright@1.56.1, playwright, Candidate, ConstResult, PARTY_NAME_MAP, require, yearArg, main() (+3 more)

### Community 48 - "Media Components and Heroes"
Cohesion: 0.22
Nodes (8): ImageMedia(), Media(), Props, VideoMedia(), cssVariables, image3, Media, getMediaUrl()

### Community 49 - "(home)/page.tsx"
Cohesion: 0.39
Nodes (5): baseUrl, getHomePageData, HomePage(), metadata, DataCatalogJsonLd()

### Community 50 - "AdSense to OpenPanel Script"
Cohesion: 0.17
Nodes (14): args, catchUp, dateArg, dates, env(), github(), importDay(), loadState() (+6 more)

### Community 51 - "X Post Test Script"
Cohesion: 0.09
Nodes (17): compat, __dirname, eslintConfig, __filename, appClient, args, assemblyId, assemblyIdx (+9 more)

### Community 52 - "Collection Access Control"
Cohesion: 0.22
Nodes (9): anyone(), authenticated(), isAuthenticated, Authors, Categories, dirname, filename, Media (+1 more)

### Community 53 - "Link Fields"
Cohesion: 0.18
Nodes (12): appearanceOptions, link(), LinkAppearances, LinkType, linkGroup(), LinkGroupType, Footer, revalidateFooter() (+4 more)

### Community 55 - "shadcn Components Config"
Cohesion: 0.14
Nodes (13): aliases, components, utils, rsc, $schema, style, tailwind, baseColor (+5 more)

### Community 56 - "UP Data Seeding"
Cohesion: 0.20
Nodes (10): ALLIANCES, __dirname, DISTRICT_RENAME, DISTRICT_ZONE, getZoneId(), getZoneName(), main(), normalizeDistrictName() (+2 more)

### Community 57 - "[pageSlug]/page.tsx"
Cohesion: 0.12
Nodes (21): Args, PageClient(), dynamic, generateMetadata(), Page(), queryPageBySlug, FormBlock(), FormBlockType (+13 more)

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

### Community 63 - "Initial Blog Seeding"
Cohesion: 0.17
Nodes (9): dotenv@16.4.7, dotenv, TARGET_SLUGS, bulletList(), heading(), LexicalNode, listItem(), posts (+1 more)

### Community 64 - "Prediction Import Script"
Cohesion: 0.32
Nodes (6): importSpec, main(), normalizeImagePath(), normalizeText(), RawPredictionFile, RawPredictionRecord

### Community 65 - "importMap.js"
Cohesion: 0.07
Nodes (19): @payloadcms/next@3.68.4, @payloadcms/next, @payloadcms/plugin-seo, importMap, Args, Args, GET, OPTIONS (+11 more)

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

### Community 70 - "UP Election History Seeding"
Cohesion: 0.24
Nodes (8): args, CsvRow, __dirname, dryRun, main(), normalizeParty(), PARTY_MAP, readCsv()

### Community 71 - "node_modules_types_react_index_d_useeffect"
Cohesion: 0.10
Nodes (18): Props, addRecentSearch(), categoryConfig, clearRecentSearches(), CommandPalette(), handleClearRecent(), CommandPaletteProps, getRecentSearches() (+10 more)

### Community 72 - "layout.ts"
Cohesion: 0.10
Nodes (26): VoteTransferChartProps, AlluvialNode, buildItems(), buildVoteTransferLayout(), topParties(), Candidate, COL_W, ElectionYear (+18 more)

### Community 73 - "extract_2017.py"
Cohesion: 0.11
Nodes (14): clean_name(), integer(), main(), one(), stat(), norm(), parse_summary_pdf(), parse_summary_sheet() (+6 more)

### Community 74 - "Deploy Job Permissions"
Cohesion: 0.20
Nodes (10): environment, if, name, needs, permissions, runs-on, deploy, permissions (+2 more)

### Community 75 - "ImportPredictions/index.tsx"
Cohesion: 0.14
Nodes (17): @payloadcms/ui@3.68.4, @payloadcms/ui, ImportRequestBody, maxDuration, POST(), ImportPredictions(), ParsedFile, PredictorOption (+9 more)

### Community 76 - "SeatFlipSankey/index.tsx"
Cohesion: 0.14
Nodes (22): GET(), getElectionAnalysis, GenderDistrictChart(), GenderDistrictChartProps, buildRowCounts(), HemicycleChart(), HemicycleChartProps, seatPos() (+14 more)

### Community 77 - "Build and Push Job"
Cohesion: 0.22
Nodes (9): if, name, needs, outputs, runs-on, build-and-push, image_digest, image_tag (+1 more)

### Community 78 - "Multi-State Implementation Fix Summary"
Cohesion: 0.08
Nodes (25): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Layer Summary, Build Test, Changes Made, Components Not Requiring Changes ✅ (+17 more)

### Community 79 - "UP Historical History Seeding"
Cohesion: 0.25
Nodes (7): args, __dirname, dryRun, ExtractedRow, loadYear(), main(), YEARS

### Community 80 - "ci.yml"
Cohesion: 0.08
Nodes (25): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+17 more)

### Community 81 - "Uttar Pradesh Data Availability Report"
Cohesion: 0.08
Nodes (24): API Limit Fix, API Response Examples, Commits, Compare Mode, Conclusion ✅, Config Updates ✅, Data Verification ✅, Database Records (+16 more)

### Community 82 - "Remotion Reel Video"
Cohesion: 0.28
Nodes (5): remotion@4.0.394, remotion, sampleData, ReelCard(), ReelCardProps

### Community 83 - "Vitest Test Setup"
Cohesion: 0.29
Nodes (6): vite-tsconfig-paths@5.1.4, @vitejs/plugin-react@4.5.2, vitest@3.2.3, vite-tsconfig-paths, @vitejs/plugin-react, vitest

### Community 84 - "load-up-test-db.mts"
Cohesion: 0.12
Nodes (21): assemblies, blankedPolled, constituencies, CURRENT_BOUNDARY_YEARS, districtByName, districtNames, districtOfSeat, districts (+13 more)

### Community 85 - "main"
Cohesion: 0.13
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

### Community 90 - "re"
Cohesion: 0.16
Nodes (9): candidate_rows(), number(), main(), norm(), parse_detailed(), parse_summaries(), grab(), one() (+1 more)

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

### Community 97 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 98 - "extract_2002.py"
Cohesion: 0.17
Nodes (7): main(), parse_detailed(), parse_summaries(), grab(), numbers(), result(), parse_winners()

### Community 99 - "Update Predictor API"
Cohesion: 0.50
Nodes (4): maxDuration, normalizeImagePath(), POST(), UpdatePredictorBody

### Community 100 - "extract_2007.py"
Cohesion: 0.19
Nodes (7): main(), parse_detailed(), parse_summaries(), grab(), one(), result(), split_reservation()

### Community 101 - "X Daily Post - Sequential Template Implementation"
Cohesion: 0.13
Nodes (14): Automated Schedule (Can be enabled), Card URLs, Environment Variables, Example Posting Sequence, Future Enhancements, How It Works, Implementation Details, Overview (+6 more)

### Community 103 - "engines"
Cohesion: 0.67
Nodes (3): engines, node, pnpm

### Community 114 - "assembly-map/page.tsx"
Cohesion: 0.21
Nodes (11): AssemblyMapPage(), generateMetadata(), getCasteData(), getMapStats(), Props, revalidate, PredictorPredictionMapPage(), Props (+3 more)

### Community 115 - "Election Predictions Implementation"
Cohesion: 0.15
Nodes (12): Collection Design, Commands, Current Imported Dataset, `election-predictions`, Election Predictions Implementation, Files Added, Future Imports, Import Script (+4 more)

### Community 116 - "election-results/page.tsx"
Cohesion: 0.31
Nodes (9): ElectionResultsPage(), generateMetadata(), Props, revalidate, buildLiveResultsDataset(), buildPartyTallies(), buildTickerItems(), LiveResultDoc (+1 more)

### Community 117 - "QuickViewContent.tsx"
Cohesion: 0.27
Nodes (8): AllianceData, CasteData, formatBreakdown(), getBlocType(), getLeaderImage(), QuickViewContent(), QuickViewContentProps, TwitterCardData

### Community 118 - "check_form20.py"
Cohesion: 0.36
Nodes (3): add_columns(), main(), match()

### Community 119 - "clarityTracking.ts"
Cohesion: 0.36
Nodes (8): @microsoft/clarity@1.0.2, @microsoft/clarity, grantConsent(), identifyUser(), isClarityReady(), setDimension(), trackEvent(), upgradeSession()

### Community 120 - "Analytics Events Reference"
Cohesion: 0.25
Nodes (7): Analytics Events Reference, Assembly Interactions, Examples, Search Interactions, `trackClicked`, TypeScript Event Types, UI Interactions

### Community 121 - "about/page.tsx"
Cohesion: 0.43
Nodes (6): AboutPage(), baseUrl, formatNumber(), getStats(), metadata, AboutPageJsonLd()

## Ambiguous Edges - Review These
- `Public PayloadCMS REST API` → `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`  [AMBIGUOUS]
  public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **31 isolated node(s):** `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)`, `formatNumber Shared Utility (Indian compact notation)`, `getEnglishName Bilingual Name Utility` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1071 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `scripts` connect `Package Scripts` to `Wikidata Queries`, `Dev Package Dependencies`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **What connects `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Analytics Event Tracking` be split into smaller, more focused modules?**
  _Cohesion score 0.0741687979539642 - nodes in this community are weakly interconnected._
- **Why does `next` connect `URL and Metadata Utilities` to `getPartyColor`, `AssemblyPageClient.tsx`, `electionPredictions.ts`, `Runtime Package Dependencies`, `Payload Config and Collections`, `Dev Package Dependencies`, `node_modules_types_react_index_d`, `Posts and Search Pages`, `XCardPreview.tsx`, `Layout and Select Controls`, `ElectionPredictionMap/index.tsx`, `Assembly OG Images`, `AssemblyMap/index.tsx`, `Form Block Fields`, `MapInner.tsx`, `Election Data Tables`, `getStateBySlug`, `CMS Seed Data`, `Pagination and Dialog UI`, `Rich Text and Links`, `JsonLd.tsx`, `UTM and Share Page`, `[slug]/page.tsx`, `election-data-table/route.ts`, `State Config Registry`, `Posts Collection Hooks`, `Payload Plugins`, `trackClicked`, `Media Components and Heroes`, `(home)/page.tsx`, `Link Fields`, `[pageSlug]/page.tsx`, `importMap.js`, `node_modules_types_react_index_d_useeffect`, `ImportPredictions/index.tsx`, `SeatFlipSankey/index.tsx`, `Update Predictor API`, `assembly-map/page.tsx`, `election-results/page.tsx`, `about/page.tsx`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Should `getPartyColor` be split into smaller, more focused modules?**
  _Cohesion score 0.12391193036354327 - nodes in this community are weakly interconnected._
- **Why does `start` connect `Wikidata Queries` to `Package Scripts`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Public PayloadCMS REST API` and `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._