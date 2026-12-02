# Graph Report - indiastats-cms  (2026-12-02)

## Corpus Check
- 482 files · ~897,991 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 71 file(s) not represented in the graph (top: .xls 30, .csv 21, (none) 7)

## Summary
- 2871 nodes · 7224 edges · 132 communities (117 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 114 edges (avg confidence: 0.87)
- Token cost: 310,324 input · 0 output

## Graph Freshness
- Built from commit: `fc66ed47`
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
- Card
- CasteDemographicsClient.tsx
- XCardPreview.tsx
- Layout and Select Controls
- cn
- AdSense Import Workflow
- openpanel.ts
- ui.ts
- AssemblyMap/index.tsx
- Label
- MapInner.tsx
- getServerSideURL
- Election Data Tables
- booths/page.tsx
- CMS Seed Data
- ElectionPredictionMap/index.tsx
- Rich Text and Links
- Multi-State Design Specs
- JsonLd.tsx
- Button
- Batch Blog Seeding
- Wikipedia Scraper Agents
- Post
- Docker Build Workflow Steps
- Multi-State Fix Verification Report
- next
- getStateByCode
- TypeScript Config
- Legacy Deploy Workflow
- QuickViewContent.tsx
- RichText/index.tsx
- Wiki Flow State Models
- Docker Compose Services
- Payload Plugins
- Wikitext Parsing
- election-data-table/route.ts
- Package Scripts
- trackClicked
- MostWinningPartiesCard/index.tsx
- ECI Live Results Scraper
- Media Components and Heroes
- ImportPredictions/index.tsx
- AdSense to OpenPanel Script
- X Post Test Script
- node_modules_types_react_index_d_usestate
- Pages/index.ts
- election-results Route Uses stateConfig.electionYears
- shadcn Components Config
- seed-up-data.mts
- [assemblySlug]/page.tsx
- Multi-State Implementation Issues - Deep Dive Analysis
- CLAUDE.md Project Guide
- Wiki Flow Orchestration
- SEO Blog Expansion Plan
- Before/After Comparison - Multi-State Fix
- Initial Blog Seeding
- events/index.ts
- [[...segments]]/not-found.tsx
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
- node_modules_types_react_index_d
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
- importMap.js
- Workflow Change Detection
- Workflow Triggers
- Database Baseline Migration
- FormerSeatView.tsx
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
- [...slug]/route.ts
- trackImpression
- seed-up-election-history.mts
- next.config.js
- build_seat_map.py
- seed-up-election-history-historical.mts
- import-election-predictions.mts
- dotenv
- Request for the missing 2002 Uttar Pradesh result page (seat 403)
- (x-card)/layout.tsx
- (payload)/layout.tsx
- parse_summaries

## God Nodes (most connected - your core abstractions)
1. `payload` - 121 edges
2. `next` - 121 edges
3. `Card()` - 91 edges
4. `CardContent()` - 91 edges
5. `cn()` - 86 edges
6. `getPartyColor()` - 77 edges
7. `getServerSideURL()` - 60 edges
8. `lucide-react` - 58 edges
9. `trackClicked()` - 53 edges
10. `getStateBySlug()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `Security Considerations ✅` --references--> `getStateByCode()`  [INFERRED]
  docs/archive/VERIFICATION_REPORT.md → src/config/states/index.ts
- `2. ElectionInsightsPanel Component ✅` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_FIX_SUMMARY.md → src/components/providers/StateProvider.tsx
- `4. BoothsPageClient ✅` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_FIX_SUMMARY.md → src/components/providers/StateProvider.tsx
- `Root Cause` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_FIX_SUMMARY.md → src/components/providers/StateProvider.tsx
- `2. **ElectionInsightsPanel Component** ❌ MODERATE` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_ISSUES_ANALYSIS.md → src/components/providers/StateProvider.tsx

## Import Cycles
- 2-file cycle: `src/blocks/CallToAction/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/CallToAction/Component.tsx`
- 2-file cycle: `src/blocks/Banner/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/Banner/Component.tsx`
- 2-file cycle: `src/blocks/MediaBlock/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/MediaBlock/Component.tsx`

## Hyperedges (group relationships)
- **Blog Batch 2 Publishing Pipeline** — docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_lexical_helpers, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_seed_script, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_pexels_script [EXTRACTED 1.00]
- **New State Onboarding (config, assets, data sourcing)** — docs_adding_new_state_state_config_file, docs_adding_new_state_geojson_map, docs_adding_new_state_statecode_partitioning, data_scraper_readme_agent_pipeline, docs_superpowers_plans_2026_06_02_remove_hardcoded_data_single_source_of_truth [INFERRED 0.75]
- **Config-Driven Multi-State Rollout** — docs_superpowers_specs_2026_06_02_remove_hardcoded_data_design_stateconfig, docs_uttar_pradesh_data_requirements_up_state_config, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_browse_by_state, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_bloc_cards [INFERRED 0.85]

## Communities (132 total, 15 thin omitted)

### Community 0 - "analytics/index.ts"
Cohesion: 0.17
Nodes (21): BUTTON_NAMES, ButtonName, CONTENT_TYPES, ContentType, ERROR_SEVERITY, ERROR_TYPES, ErrorSeverity, ErrorType (+13 more)

### Community 1 - "getPartyColor"
Cohesion: 0.09
Nodes (56): GET(), getElectionAnalysis, ClosestMarginByPartyCard(), ContestIntensityCard(), DistrictDominanceCard(), DepositGauge(), LostDepositsCard(), PluralityWinnersCard() (+48 more)

### Community 2 - "AssemblyPageClient.tsx"
Cohesion: 0.05
Nodes (46): AllianceData, AssemblyData, AssemblyPageClient(), AssemblyPageClientProps, Candidate, CasteData, ElectionYear, formatNumber() (+38 more)

### Community 3 - "Payload Generated Types"
Cohesion: 0.03
Nodes (65): Alliance, AlliancesSelect, ArchiveBlockSelect, AssembliesSelect, Assembly, Auth, AuthorsSelect, Booth (+57 more)

### Community 4 - "electionPredictions.ts"
Cohesion: 0.06
Nodes (49): GET(), revalidate, AssemblyMapPage(), generateMetadata(), getCasteData(), getMapStats(), Props, revalidate (+41 more)

### Community 5 - "Runtime Package Dependencies"
Cohesion: 0.04
Nodes (45): dependencies, cross-env@^7.0.3, graphql@^16.8.2, html-to-image@1.11.13, leaflet@1.9.4, lucide-react@^0.378.0, @microsoft/clarity@1.0.2, next@15.4.10 (+37 more)

### Community 6 - "Payload Config and Collections"
Cohesion: 0.06
Nodes (32): payload, main(), anyone(), authenticated(), isAuthenticated, maxDuration, Alliances, Assemblies (+24 more)

### Community 7 - "Dev Package Dependencies"
Cohesion: 0.05
Nodes (53): description, devDependencies, autoprefixer@^10.4.19, copyfiles@^2.4.1, eslint@^9.16.0, eslint-config-next@15.4.7, @eslint/eslintrc@^3.2.0, jsdom@26.1.0 (+45 more)

### Community 8 - "Card"
Cohesion: 0.07
Nodes (60): lucide-react, Booth, BoothPageClient(), BoothPageClientProps, AllianceData, Assembly, CasteData, DistrictData (+52 more)

### Community 9 - "CasteDemographicsClient.tsx"
Cohesion: 0.17
Nodes (8): @radix-ui/react-tooltip@1.2.8, @radix-ui/react-tooltip, CasteData, renderCasteCell(), CasteDemographicsClientProps, RANK_COLORS, renderCasteCell(), TooltipContent

### Community 10 - "XCardPreview.tsx"
Cohesion: 0.21
Nodes (47): Badge(), BlocSection(), cardBase, CardData, CASTE_COLORS, CasteSection(), cleanName(), deriveStats() (+39 more)

### Community 11 - "Layout and Select Controls"
Cohesion: 0.21
Nodes (13): Logo(), Props, Footer(), POLICY_LINKS, HeaderClient(), HeaderClientProps, Header(), HeaderNav() (+5 more)

### Community 12 - "cn"
Cohesion: 0.16
Nodes (23): Pagination(), CardDescription(), CardFooter(), Checkbox(), Pagination(), PaginationContent(), PaginationEllipsis(), PaginationItem() (+15 more)

### Community 13 - "AdSense Import Workflow"
Cohesion: 0.04
Nodes (44): concurrency, cancel-in-progress, group, description, required, type, ADSENSE_ACCOUNT, ADSENSE_IMPORT_START_DATE (+36 more)

### Community 14 - "openpanel.ts"
Cohesion: 0.15
Nodes (16): @openpanel/nextjs@1.5.4, @openpanel/nextjs, getOp(), isOpenPanelEnabled(), OPENPANEL_API_URL, OPENPANEL_CLIENT_ID, OPENPANEL_DNT_FILTER, OPENPANEL_OPTIONS (+8 more)

### Community 15 - "ui.ts"
Cohesion: 0.15
Nodes (14): clsx@^2.1.1, clsx, Page(), ArchiveBlock(), RelatedPosts(), RelatedPostsProps, Card(), CardPostData (+6 more)

### Community 16 - "AssemblyMap/index.tsx"
Cohesion: 0.08
Nodes (32): react-leaflet@5.0.0, react-leaflet, ElectionResultsLoading(), StateLoading(), AssemblyMap(), getAssemblyId(), handleAssemblySearch(), styleFeature() (+24 more)

### Community 17 - "Label"
Cohesion: 0.21
Nodes (20): @payloadcms/plugin-form-builder, react-hook-form, Checkbox(), Country(), countryOptions, Email(), Error(), Message() (+12 more)

### Community 18 - "MapInner.tsx"
Cohesion: 0.22
Nodes (12): TamilNaduGeoJson, ElectionAnalysisMap, MapSkeleton(), acToId(), ConstituencyPopup(), ElectionAnalysisMapInner(), ElectionAnalysisMapProps, GeoLayer() (+4 more)

### Community 19 - "getServerSideURL"
Cohesion: 0.07
Nodes (34): next-sitemap, baseUrl, metadata, baseUrl, getHomePageData, HomePage(), metadata, baseUrl (+26 more)

### Community 20 - "Election Data Tables"
Cohesion: 0.10
Nodes (32): Common Properties (all `trackViewed` calls), Content Views, Page Views, `trackViewed`, PAGE_NAMES, trackViewed(), setPageContext(), ElectionDataPage() (+24 more)

### Community 21 - "booths/page.tsx"
Cohesion: 0.18
Nodes (11): GET(), SearchResult, SearchResults, BoothsPage(), generateMetadata(), generateStaticParams(), Props, revalidate (+3 more)

### Community 22 - "CMS Seed Data"
Cohesion: 0.12
Nodes (19): POST(), contactForm, contact(), ContactArgs, home(), HomeArgs, image1, image2 (+11 more)

### Community 23 - "ElectionPredictionMap/index.tsx"
Cohesion: 0.05
Nodes (65): AdSlotProps, Window, ElectionPredictionMap(), ElectionPredictionMapProps, ForecastBar(), getDisplayText(), getFeatureAssemblyId(), getPolygonCentroid() (+57 more)

### Community 24 - "Rich Text and Links"
Cohesion: 0.20
Nodes (14): CallToActionBlock(), ContentBlock(), blockComponents, CMSLink(), CMSLinkType, RichText(), HighImpactHero(), LowImpactHero() (+6 more)

### Community 25 - "Multi-State Design Specs"
Cohesion: 0.08
Nodes (25): Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation), formatNumber Shared Utility (Indian compact notation), getEnglishName Bilingual Name Utility, getServerSideURL Replaces Inline baseUrl, Phase 3 Performance (OG asset caching, Cache-Control, DB-level filtering), Codebase Cleanup Implementation Plan, Skeleton and SectionAccent UI Primitives, [stateSlug] error.tsx and loading.tsx Resilience (+17 more)

### Community 26 - "JsonLd.tsx"
Cohesion: 0.07
Nodes (39): AboutPage(), baseUrl, formatNumber(), getStats(), metadata, baseUrl, metadata, MethodologyPage() (+31 more)

### Community 27 - "Button"
Cohesion: 0.18
Nodes (13): class-variance-authority@^0.7.0, class-variance-authority, formatNumber(), HomePageClient(), HomePageClientProps, StatCounter(), useAnimatedCounter(), NotFound() (+5 more)

### Community 28 - "Batch Blog Seeding"
Cohesion: 0.16
Nodes (19): BlogPostSeed, bulletList(), heading(), LexicalNode, listItem(), paragraph(), richText(), text() (+11 more)

### Community 29 - "Wikipedia Scraper Agents"
Cohesion: 0.15
Nodes (6): make_list_agent(), fetch_one(), fetch_wikipedia_wikitext(), fetch_wikitext(), search_and_fetch_wikipedia(), search_wikipedia_title()

### Community 30 - "Post"
Cohesion: 0.52
Nodes (4): PostHero(), Post, formatAuthors(), formatDateTime()

### Community 31 - "Docker Build Workflow Steps"
Cohesion: 0.09
Nodes (23): with, build-args, cache-from, cache-to, context, filters, ignore-versions, images (+15 more)

### Community 32 - "Multi-State Fix Verification Report"
Cohesion: 0.05
Nodes (37): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Backend Verification ✅, API Calls with stateCode ✅, Backward Compatibility ✅, Code Verification ✅ (+29 more)

### Community 33 - "next"
Cohesion: 0.07
Nodes (31): next, GET(), getAlliances, buildAssemblyInfo(), GET(), getAssemblyInfo, buildBooth(), GET() (+23 more)

### Community 34 - "getStateByCode"
Cohesion: 0.06
Nodes (37): generateRoutingMap(), stateCodeToSlug(), _fontBold, _fontRegular, GET(), revalidate, runtime, _fontBold (+29 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+14 more)

### Community 36 - "Legacy Deploy Workflow"
Cohesion: 0.09
Nodes (21): environment, name, runs-on, steps, GH_TOKEN, VERSION, version, jobs (+13 more)

### Community 37 - "QuickViewContent.tsx"
Cohesion: 0.13
Nodes (18): QuickViewContent, TwitterCardModal(), TwitterCardModalProps, AllianceData, AssemblyData, CasteData, formatBreakdown(), getBlocType() (+10 more)

### Community 38 - "RichText/index.tsx"
Cohesion: 0.13
Nodes (16): BannerBlock(), Props, Code(), Props, CodeBlock(), CodeBlockProps, Props, CopyButton() (+8 more)

### Community 39 - "Wiki Flow State Models"
Cohesion: 0.15
Nodes (5): _parse_constituency_data(), ConstituencyRecord, ElectionResult, WikidataItem, WikiFlowState

### Community 40 - "Docker Compose Services"
Cohesion: 0.10
Nodes (20): driver, command, image, logging, ports, volumes, command, depends_on (+12 more)

### Community 41 - "Payload Plugins"
Cohesion: 0.10
Nodes (17): @payloadcms/plugin-nested-docs@3.68.4, @payloadcms/plugin-redirects@3.68.4, @payloadcms/plugin-search@3.68.4, @payloadcms/plugin-seo@3.68.4, @payloadcms/storage-azure@3.68.4, @payloadcms/storage-s3@3.68.4, @payloadcms/plugin-nested-docs, @payloadcms/plugin-redirects (+9 more)

### Community 42 - "Wikitext Parsing"
Cohesion: 0.14
Nodes (9): make_detail_agent(), _clean(), extract_election_years_from_text(), extract_links(), extract_plain_text(), parse_constituency_infobox(), parse_constituency_list_table(), parse_infobox() (+1 more)

### Community 43 - "election-data-table/route.ts"
Cohesion: 0.17
Nodes (16): AssemblyElectionData, buildElectionDataTable(), CandidateData, ElectionDataTableResponse, GET(), getElectionDataTable, getElectionYears, computeElectionAnalysis() (+8 more)

### Community 44 - "Package Scripts"
Cohesion: 0.09
Nodes (22): scripts, build, dev, dev:next, dev:prod, eci:push, generate:importmap, generate:types (+14 more)

### Community 45 - "trackClicked"
Cohesion: 0.12
Nodes (29): html-to-image, trackClicked(), getPageContext(), CasteDemographicsClient(), AssemblyData, DashboardClient(), DashboardClientProps, EXPLORE_CARDS (+21 more)

### Community 46 - "MostWinningPartiesCard/index.tsx"
Cohesion: 0.16
Nodes (12): MostWinningPartiesCard, AllianceData, AllianceWins, Candidate, ElectionData, getLeaderImage(), MostWinningPartiesCard(), calculateAllianceWins() (+4 more)

### Community 47 - "ECI Live Results Scraper"
Cohesion: 0.13
Nodes (11): playwright@1.56.1, playwright, Candidate, ConstResult, PARTY_NAME_MAP, require, yearArg, main() (+3 more)

### Community 48 - "Media Components and Heroes"
Cohesion: 0.22
Nodes (8): ImageMedia(), Media(), Props, VideoMedia(), cssVariables, image3, Media, getMediaUrl()

### Community 49 - "ImportPredictions/index.tsx"
Cohesion: 0.31
Nodes (7): ImportPredictions(), ParsedFile, PredictorOption, BeforeDashboard(), SeedButton(), SuccessMessage(), ImportPredictionsResult

### Community 50 - "AdSense to OpenPanel Script"
Cohesion: 0.17
Nodes (14): args, catchUp, dateArg, dates, env(), github(), importDay(), loadState() (+6 more)

### Community 51 - "X Post Test Script"
Cohesion: 0.09
Nodes (17): compat, __dirname, eslintConfig, __filename, appClient, args, assemblyId, assemblyIdx (+9 more)

### Community 52 - "node_modules_types_react_index_d_usestate"
Cohesion: 0.12
Nodes (17): Props, Assembly, AssemblySearchProps, District, addRecentSearch(), categoryConfig, clearRecentSearches(), CommandPalette() (+9 more)

### Community 53 - "Pages/index.ts"
Cohesion: 0.07
Nodes (31): @payloadcms/richtext-lexical, authenticatedOrPublished(), Archive, Banner, CallToAction, Code, columnFields, Content (+23 more)

### Community 55 - "shadcn Components Config"
Cohesion: 0.14
Nodes (13): aliases, components, utils, rsc, $schema, style, tailwind, baseColor (+5 more)

### Community 56 - "seed-up-data.mts"
Cohesion: 0.19
Nodes (10): ALLIANCES, __dirname, DISTRICT_RENAME, DISTRICT_ZONE, getZoneId(), getZoneName(), main(), normalizeDistrictName() (+2 more)

### Community 57 - "[assemblySlug]/page.tsx"
Cohesion: 0.07
Nodes (38): generateMetadata(), _getAssemblyData(), getAssemblyData(), PageProps, revalidate, dynamicParams, FormerSeatPage(), generateMetadata() (+30 more)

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
Cohesion: 0.21
Nodes (7): TARGET_SLUGS, bulletList(), heading(), LexicalNode, listItem(), posts, text()

### Community 64 - "events/index.ts"
Cohesion: 0.25
Nodes (18): AssemblyComparedProperties, AssemblyViewedProperties, ButtonClickedProperties, ElectionYearSelectedProperties, ErrorOccurredProperties, EventHandler, EventProperties, LinkClickedProperties (+10 more)

### Community 65 - "[[...segments]]/not-found.tsx"
Cohesion: 0.22
Nodes (3): importMap, Args, Args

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
Cohesion: 0.15
Nodes (15): @payloadcms/admin-bar@3.68.4, @payloadcms/admin-bar, metadata, RootLayout(), FormBlock(), AdminBar(), collectionLabels, Title() (+7 more)

### Community 71 - "HeaderTheme/index.tsx"
Cohesion: 0.07
Nodes (32): PageClient(), PageClient(), dynamic, Page(), Args, PageClient(), generateMetadata(), Page() (+24 more)

### Community 72 - "layout.ts"
Cohesion: 0.10
Nodes (26): VoteTransferChartProps, AlluvialNode, buildItems(), buildVoteTransferLayout(), topParties(), Candidate, COL_W, ElectionYear (+18 more)

### Community 73 - "extract_2017.py"
Cohesion: 0.11
Nodes (14): clean_name(), integer(), main(), one(), stat(), norm(), parse_summary_pdf(), parse_summary_sheet() (+6 more)

### Community 74 - "Deploy Job Permissions"
Cohesion: 0.20
Nodes (10): environment, if, name, needs, permissions, runs-on, deploy, permissions (+2 more)

### Community 75 - "[pageSlug]/page.tsx"
Cohesion: 0.10
Nodes (26): Args, dynamic, generateMetadata(), Page(), queryPageBySlug, Args, PageClient(), dynamic (+18 more)

### Community 76 - "node_modules_types_react_index_d"
Cohesion: 0.18
Nodes (7): recharts, ElectionData, PartyWinsChartProps, StateContext, CustomTooltip(), WaveTimelineProps, WaveDataPoint

### Community 77 - "Build and Push Job"
Cohesion: 0.22
Nodes (9): if, name, needs, outputs, runs-on, build-and-push, image_digest, image_tag (+1 more)

### Community 78 - "Multi-State Implementation Fix Summary"
Cohesion: 0.08
Nodes (25): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Layer Summary, Build Test, Changes Made, Components Not Requiring Changes ✅ (+17 more)

### Community 79 - "dashboard/page.tsx"
Cohesion: 0.36
Nodes (7): computeElectionSnapshot(), DashboardPage(), generateMetadata(), _getDashboardData(), getDashboardData(), Props, SnapshotResult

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
Cohesion: 0.13
Nodes (23): metadata, SharePage(), BASE_URL, CHANNEL_META, CopiedState, CopyButton(), DESTINATION_PAGES, Friend (+15 more)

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
Cohesion: 0.43
Nodes (4): @payloadcms/ui, BeforeLogin(), RowLabel(), RowLabel()

### Community 93 - "Workflow Change Detection"
Cohesion: 0.40
Nodes (5): name, outputs, runs-on, changes, app

### Community 94 - "Workflow Triggers"
Cohesion: 0.40
Nodes (5): on, push, workflow_dispatch, branches, paths

### Community 95 - "Database Baseline Migration"
Cohesion: 0.25
Nodes (3): migrations, @payloadcms/db-postgres@3.68.4, @payloadcms/db-postgres

### Community 96 - "FormerSeatView.tsx"
Cohesion: 0.39
Nodes (7): fmt(), FormerSeatView(), FormerSeatViewProps, FormerSeatYear, StatBox(), YearSection(), FormerSeat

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
Cohesion: 0.29
Nodes (5): @payloadcms/next@3.68.4, @payloadcms/next, GET, OPTIONS, POST

### Community 115 - "Election Predictions Implementation"
Cohesion: 0.15
Nodes (12): Collection Design, Commands, Current Imported Dataset, `election-predictions`, Election Predictions Implementation, Files Added, Future Imports, Import Script (+4 more)

### Community 116 - "Analytics Events Reference"
Cohesion: 0.18
Nodes (9): Analytics Events Reference, Assembly Interactions, Common Properties (all `trackClicked` calls), Examples, Search Interactions, `trackClicked`, TypeScript Event Types, UI Interactions (+1 more)

### Community 117 - "import-predictions/route.ts"
Cohesion: 0.33
Nodes (8): ImportRequestBody, maxDuration, POST(), importPredictions(), ImportPredictionsInput, normalizeImagePath(), normalizeText(), RawPredictionRecord

### Community 118 - "check_form20.py"
Cohesion: 0.21
Nodes (6): add_columns(), candidate_blocks(), candidate_rows(), main(), match(), number()

### Community 119 - "tracker.ts"
Cohesion: 0.13
Nodes (17): ViewedEvent, currentPageContext, identify(), normalizeProperties(), providers, registerProvider(), setUserProperties(), track() (+9 more)

### Community 120 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 121 - "trackImpression"
Cohesion: 0.60
Nodes (4): Common Properties (all `trackImpression` calls), `trackImpression`, ImpressionEvent, trackImpression()

### Community 122 - "seed-up-election-history.mts"
Cohesion: 0.24
Nodes (8): args, CsvRow, __dirname, dryRun, main(), normalizeParty(), PARTY_MAP, readCsv()

### Community 124 - "build_seat_map.py"
Cohesion: 0.36
Nodes (4): load(), main(), norm(), spell()

### Community 125 - "seed-up-election-history-historical.mts"
Cohesion: 0.25
Nodes (7): args, __dirname, dryRun, ExtractedRow, loadYear(), main(), YEARS

### Community 126 - "import-election-predictions.mts"
Cohesion: 0.32
Nodes (6): importSpec, main(), normalizeImagePath(), normalizeText(), RawPredictionFile, RawPredictionRecord

### Community 127 - "dotenv"
Cohesion: 0.09
Nodes (16): dotenv@16.4.7, postgres@3.4.9, @playwright/test@1.56.1, dotenv, @playwright/test, postgres, AUTHOR, POST_SLUGS (+8 more)

### Community 128 - "Request for the missing 2002 Uttar Pradesh result page (seat 403)"
Cohesion: 0.40
Nodes (4): Draft text, Request for the missing 2002 Uttar Pradesh result page (seat 403), What is missing, Where to ask

### Community 129 - "(x-card)/layout.tsx"
Cohesion: 0.40
Nodes (4): geist@^1.3.0, geist, metadata, XCardLayout()

### Community 137 - "parse_summaries"
Cohesion: 1.00
Nodes (3): parse_summaries(), grab(), one()

## Ambiguous Edges - Review These
- `Public PayloadCMS REST API` → `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`  [AMBIGUOUS]
  public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **31 isolated node(s):** `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Thin Blog Content and Missing Authors (E-E-A-T)`, `Core Web Vitals Performance Fixes`, `Sitemap Fixes (districtId mapping, lastmod)` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1105 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `getPartyColor`, `AssemblyPageClient.tsx`, `(x-card)/layout.tsx`, `electionPredictions.ts`, `Runtime Package Dependencies`, `Payload Config and Collections`, `Dev Package Dependencies`, `Card`, `CasteDemographicsClient.tsx`, `Layout and Select Controls`, `cn`, `ui.ts`, `AssemblyMap/index.tsx`, `MapInner.tsx`, `getServerSideURL`, `Election Data Tables`, `booths/page.tsx`, `ElectionPredictionMap/index.tsx`, `Rich Text and Links`, `JsonLd.tsx`, `Button`, `getStateByCode`, `QuickViewContent.tsx`, `RichText/index.tsx`, `Payload Plugins`, `election-data-table/route.ts`, `trackClicked`, `MostWinningPartiesCard/index.tsx`, `Media Components and Heroes`, `node_modules_types_react_index_d_usestate`, `Pages/index.ts`, `[assemblySlug]/page.tsx`, `[[...segments]]/not-found.tsx`, `(frontend)/layout.tsx`, `HeaderTheme/index.tsx`, `[pageSlug]/page.tsx`, `dashboard/page.tsx`, `SharePageClient.tsx`, `FormerSeatView.tsx`, `Update Predictor API`, `import-predictions/route.ts`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **What connects `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Thin Blog Content and Missing Authors (E-E-A-T)` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPartyColor` be split into smaller, more focused modules?**
  _Cohesion score 0.09131652661064425 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `Package Scripts` to `Wikidata Queries`, `Dev Package Dependencies`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `AssemblyPageClient.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0506558118498417 - nodes in this community are weakly interconnected._
- **Why does `start` connect `Wikidata Queries` to `Package Scripts`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Public PayloadCMS REST API` and `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._