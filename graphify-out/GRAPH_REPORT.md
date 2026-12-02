# Graph Report - indiastats-cms  (2026-12-02)

## Corpus Check
- 485 files · ~900,194 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 71 file(s) not represented in the graph (top: .xls 30, .csv 21, (none) 7)

## Summary
- 2894 nodes · 7272 edges · 149 communities (129 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 115 edges (avg confidence: 0.87)
- Token cost: 310,324 input · 0 output

## Graph Freshness
- Built from commit: `67c3796a`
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
- lucide-react
- XCardPreview.tsx
- Layout and Select Controls
- cn
- AdSense Import Workflow
- openpanel.ts
- [pageNumber]/page.tsx
- AssemblyMap/index.tsx
- Label
- MapInner.tsx
- getServerSideURL
- Election Data Tables
- getStateBySlug
- CMS Seed Data
- ElectionResultsMap/index.tsx
- Rich Text and Links
- Multi-State Design Specs
- JsonLd.tsx
- trackViewed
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
- ElectionPredictionMap/index.tsx
- Package Scripts
- Posts/index.ts
- AnalyticsTracker.tsx
- ECI Live Results Scraper
- Media Components and Heroes
- ImportPredictions/index.tsx
- AdSense to OpenPanel Script
- ElectionInsightsPanel/index.tsx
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
- dotenv
- events/index.ts
- (payload)/layout.tsx
- Wikidata Queries
- Schema Migration Job
- Deploy Workflow Steps
- AdSense OAuth Script
- Country/index.tsx
- node_modules_types_react_index_d
- layout.ts
- extract_2017.py
- Deploy Job Permissions
- [pageSlug]/page.tsx
- (home)/page.tsx
- Build and Push Job
- Multi-State Implementation Fix Summary
- states/index.ts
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
- electionResults.ts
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
- stateCodeToSlug
- seed-up-election-history.mts
- next.config.js
- build_seat_map.py
- seed-up-election-history-historical.mts
- import-election-predictions.mts
- seed-blog-post-images.mts
- Request for the missing 2002 Uttar Pradesh result page (seat 403)
- Theme/index.tsx
- former-constituencies/[year]/page.tsx
- election-results/page.tsx
- QuickViewContent.tsx
- IndiaStats.org SEO Audit 2026
- State Configuration System (StateConfig registry)
- push-db-schema.ts
- CrewAI ConstituencyFlow Pipeline
- parse_summaries
- vitest
- assembly-map/page.tsx
- caste-demographics/page.tsx
- StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels)
- node_modules_types_react_index_d_useref
- fix-authors-schema.mts
- @playwright/test
- assemblyRouting.ts
- Footer/config.ts
- @radix-ui/react-dialog
- pnpm

## God Nodes (most connected - your core abstractions)
1. `next` - 122 edges
2. `payload` - 121 edges
3. `Card()` - 91 edges
4. `CardContent()` - 91 edges
5. `cn()` - 86 edges
6. `getPartyColor()` - 77 edges
7. `getServerSideURL()` - 60 edges
8. `lucide-react` - 58 edges
9. `trackClicked()` - 51 edges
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
- 2-file cycle: `src/blocks/Banner/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/Banner/Component.tsx`
- 2-file cycle: `src/blocks/MediaBlock/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/MediaBlock/Component.tsx`
- 2-file cycle: `src/blocks/CallToAction/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/CallToAction/Component.tsx`

## Hyperedges (group relationships)
- **Blog Batch 2 Publishing Pipeline** — docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_lexical_helpers, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_seed_script, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_pexels_script [EXTRACTED 1.00]
- **New State Onboarding (config, assets, data sourcing)** — docs_adding_new_state_state_config_file, docs_adding_new_state_geojson_map, docs_adding_new_state_statecode_partitioning, data_scraper_readme_agent_pipeline, docs_superpowers_plans_2026_06_02_remove_hardcoded_data_single_source_of_truth [INFERRED 0.75]
- **Config-Driven Multi-State Rollout** — docs_superpowers_specs_2026_06_02_remove_hardcoded_data_design_stateconfig, docs_uttar_pradesh_data_requirements_up_state_config, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_browse_by_state, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_bloc_cards [INFERRED 0.85]

## Communities (149 total, 20 thin omitted)

### Community 0 - "analytics/index.ts"
Cohesion: 0.17
Nodes (22): BUTTON_NAMES, ButtonName, CONTENT_TYPES, ContentType, ERROR_SEVERITY, ERROR_TYPES, ErrorSeverity, ErrorType (+14 more)

### Community 1 - "getPartyColor"
Cohesion: 0.11
Nodes (39): GET(), getElectionAnalysis, ContestIntensityCard(), DistrictDominanceCard(), VoteToSeatChart(), ElectionAnalysisClient(), ElectionAnalysisClientProps, ConstituencyLeaderboard() (+31 more)

### Community 2 - "AssemblyPageClient.tsx"
Cohesion: 0.05
Nodes (41): AllianceData, AssemblyData, AssemblyPageClient(), AssemblyPageClientProps, Candidate, CasteData, ElectionYear, formatNumber() (+33 more)

### Community 3 - "Payload Generated Types"
Cohesion: 0.03
Nodes (67): Alliance, AlliancesSelect, ArchiveBlockSelect, AssembliesSelect, Assembly, Auth, AuthorsSelect, Booth (+59 more)

### Community 4 - "electionPredictions.ts"
Cohesion: 0.10
Nodes (28): GET(), revalidate, ElectionPredictionsListingPage(), generateMetadata(), Props, revalidate, PredictorRedirectPage(), Props (+20 more)

### Community 5 - "Runtime Package Dependencies"
Cohesion: 0.04
Nodes (53): dependencies, class-variance-authority@^0.7.0, clsx@^2.1.1, cross-env@^7.0.3, geist@^1.3.0, graphql@^16.8.2, html-to-image@1.11.13, leaflet@1.9.4 (+45 more)

### Community 6 - "Payload Config and Collections"
Cohesion: 0.07
Nodes (26): payload, main(), anyone(), authenticated(), isAuthenticated, Alliances, Assemblies, Authors (+18 more)

### Community 7 - "Dev Package Dependencies"
Cohesion: 0.06
Nodes (45): description, devDependencies, autoprefixer@^10.4.19, copyfiles@^2.4.1, eslint@^9.16.0, eslint-config-next@15.4.7, @eslint/eslintrc@^3.2.0, jsdom@26.1.0 (+37 more)

### Community 8 - "Card"
Cohesion: 0.07
Nodes (49): recharts, VotesSharesChart, Booth, BoothPageClient(), BoothPageClientProps, CasteData, CasteDemographicsClient(), renderCasteCell() (+41 more)

### Community 9 - "lucide-react"
Cohesion: 0.16
Nodes (26): lucide-react, ClosestMarginByPartyCard(), DepositGauge(), LostDepositsCard(), PluralityWinnersCard(), RunnerUpCard(), SecondPlaceCard(), SecondPlaceGauge() (+18 more)

### Community 10 - "XCardPreview.tsx"
Cohesion: 0.14
Nodes (65): Badge(), BlocSection(), cardBase, CardData, CASTE_COLORS, CasteSection(), cleanName(), deriveStats() (+57 more)

### Community 11 - "Layout and Select Controls"
Cohesion: 0.23
Nodes (11): Logo(), Props, Footer(), POLICY_LINKS, HeaderClient(), Header(), HeaderNav(), useCommandPalette() (+3 more)

### Community 12 - "cn"
Cohesion: 0.16
Nodes (21): metadata, XCardLayout(), CardPostData, Props, Pagination(), ButtonProps, buttonVariants, CardDescription() (+13 more)

### Community 13 - "AdSense Import Workflow"
Cohesion: 0.04
Nodes (44): concurrency, cancel-in-progress, group, description, required, type, ADSENSE_ACCOUNT, ADSENSE_IMPORT_START_DATE (+36 more)

### Community 14 - "openpanel.ts"
Cohesion: 0.16
Nodes (15): getOp(), isOpenPanelEnabled(), OPENPANEL_API_URL, OPENPANEL_CLIENT_ID, OPENPANEL_DNT_FILTER, OPENPANEL_OPTIONS, OPENPANEL_SCRIPT_URL, openPanelAllowed() (+7 more)

### Community 15 - "[pageNumber]/page.tsx"
Cohesion: 0.17
Nodes (13): PageClient(), dynamic, Page(), Args, generateMetadata(), Page(), revalidate, ArchiveBlock() (+5 more)

### Community 16 - "AssemblyMap/index.tsx"
Cohesion: 0.08
Nodes (32): AllianceSeat, AllianceSummary(), AllianceSummaryProps, AssemblyMap(), getAssemblyId(), handleAssemblySearch(), styleFeature(), AssemblyMapProps (+24 more)

### Community 17 - "Label"
Cohesion: 0.16
Nodes (22): @payloadcms/plugin-form-builder, react-hook-form, Checkbox(), FormBlockType, Email(), Error(), fields, Message() (+14 more)

### Community 18 - "MapInner.tsx"
Cohesion: 0.11
Nodes (21): react-leaflet@5.0.0, react-leaflet, TamilNaduGeoJson, acToId(), ConstituencyPopup(), ElectionAnalysisMapInner(), GeoLayer(), L (+13 more)

### Community 19 - "getServerSideURL"
Cohesion: 0.07
Nodes (32): baseUrl, metadata, Args, PageClient(), PostAnalytics, dynamic, generateMetadata(), Post() (+24 more)

### Community 20 - "Election Data Tables"
Cohesion: 0.08
Nodes (45): html-to-image, trackClicked(), getPageContext(), ElectionDataPage(), metadata, Booth, BoothsPageClient(), BoothsPageClientProps (+37 more)

### Community 21 - "getStateBySlug"
Cohesion: 0.10
Nodes (28): BoothPage(), generateMetadata(), Props, BoothsPage(), generateMetadata(), Props, revalidate, DistrictPage() (+20 more)

### Community 22 - "CMS Seed Data"
Cohesion: 0.11
Nodes (20): maxDuration, POST(), contactForm, contact(), ContactArgs, home(), HomeArgs, image1 (+12 more)

### Community 23 - "ElectionResultsMap/index.tsx"
Cohesion: 0.18
Nodes (20): ElectionResultsMap(), flyToSeat(), ElectionResultsMapProps, getFeatureAssemblyId(), getPolygonCentroid(), MajorityBar(), MapContainer, MapTooltip() (+12 more)

### Community 24 - "Rich Text and Links"
Cohesion: 0.14
Nodes (23): BannerBlock(), Props, CallToActionBlock(), ContentBlock(), MediaBlock(), Props, blockComponents, CMSLink() (+15 more)

### Community 25 - "Multi-State Design Specs"
Cohesion: 0.08
Nodes (25): Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation), formatNumber Shared Utility (Indian compact notation), getEnglishName Bilingual Name Utility, getServerSideURL Replaces Inline baseUrl, Phase 3 Performance (OG asset caching, Cache-Control, DB-level filtering), Codebase Cleanup Implementation Plan, Skeleton and SectionAccent UI Primitives, [stateSlug] error.tsx and loading.tsx Resilience (+17 more)

### Community 26 - "JsonLd.tsx"
Cohesion: 0.10
Nodes (27): AboutPage(), baseUrl, formatNumber(), getStats(), metadata, metadata, RootLayout(), baseUrl (+19 more)

### Community 27 - "trackViewed"
Cohesion: 0.20
Nodes (12): Common Properties (all `trackViewed` calls), Content Views, Page Views, `trackViewed`, trackViewed(), ViewedEvent, formatNumber(), HomePageClient() (+4 more)

### Community 28 - "Batch Blog Seeding"
Cohesion: 0.16
Nodes (19): BlogPostSeed, bulletList(), heading(), LexicalNode, listItem(), paragraph(), richText(), text() (+11 more)

### Community 29 - "Wikipedia Scraper Agents"
Cohesion: 0.15
Nodes (6): make_list_agent(), fetch_one(), fetch_wikipedia_wikitext(), fetch_wikitext(), search_and_fetch_wikipedia(), search_wikipedia_title()

### Community 30 - "Post"
Cohesion: 0.27
Nodes (8): RelatedPosts(), RelatedPostsProps, Card(), PostHero(), Post, formatAuthors(), formatDateTime(), useClickableCard()

### Community 31 - "Docker Build Workflow Steps"
Cohesion: 0.09
Nodes (23): with, build-args, cache-from, cache-to, context, filters, ignore-versions, images (+15 more)

### Community 32 - "Multi-State Fix Verification Report"
Cohesion: 0.05
Nodes (37): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Backend Verification ✅, API Calls with stateCode ✅, Backward Compatibility ✅, Code Verification ✅ (+29 more)

### Community 33 - "next"
Cohesion: 0.07
Nodes (33): GET(), getAlliances, buildAssemblyInfo(), GET(), getAssemblyInfo, buildBooth(), GET(), getBooth (+25 more)

### Community 34 - "getStateByCode"
Cohesion: 0.04
Nodes (39): compat, __dirname, eslintConfig, __filename, generateRoutingMap(), stateCodeToSlug(), appClient, args (+31 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+14 more)

### Community 36 - "Legacy Deploy Workflow"
Cohesion: 0.09
Nodes (21): environment, name, runs-on, steps, GH_TOKEN, VERSION, version, jobs (+13 more)

### Community 37 - "QuickViewContent.tsx"
Cohesion: 0.24
Nodes (10): QuickViewContent, TwitterCardModal(), TwitterCardModalProps, AssemblyData, DialogContent, DialogDescription, DialogFooter(), DialogHeader() (+2 more)

### Community 38 - "RichText/index.tsx"
Cohesion: 0.23
Nodes (8): Code(), Props, CodeBlock(), CodeBlockProps, Props, CopyButton(), internalDocToHref(), jsxConverters()

### Community 39 - "Wiki Flow State Models"
Cohesion: 0.15
Nodes (5): _parse_constituency_data(), ConstituencyRecord, ElectionResult, WikidataItem, WikiFlowState

### Community 40 - "Docker Compose Services"
Cohesion: 0.10
Nodes (20): driver, command, image, logging, ports, volumes, command, depends_on (+12 more)

### Community 41 - "Payload Plugins"
Cohesion: 0.11
Nodes (15): @payloadcms/plugin-nested-docs@3.68.4, @payloadcms/plugin-redirects@3.68.4, @payloadcms/plugin-search@3.68.4, @payloadcms/storage-azure@3.68.4, @payloadcms/storage-s3@3.68.4, @payloadcms/plugin-nested-docs, @payloadcms/plugin-redirects, @payloadcms/plugin-search (+7 more)

### Community 42 - "Wikitext Parsing"
Cohesion: 0.14
Nodes (9): make_detail_agent(), _clean(), extract_election_years_from_text(), extract_links(), extract_plain_text(), parse_constituency_infobox(), parse_constituency_list_table(), parse_infobox() (+1 more)

### Community 43 - "ElectionPredictionMap/index.tsx"
Cohesion: 0.14
Nodes (22): setPageContext(), ElectionPredictionMap(), ElectionPredictionMapProps, ForecastBar(), getDisplayText(), getFeatureAssemblyId(), getPolygonCentroid(), HighlightFilter (+14 more)

### Community 44 - "Package Scripts"
Cohesion: 0.09
Nodes (22): scripts, build, dev, dev:next, dev:prod, eci:push, generate:importmap, generate:types (+14 more)

### Community 45 - "Posts/index.ts"
Cohesion: 0.13
Nodes (13): @payloadcms/plugin-seo, authenticatedOrPublished(), Banner, Code, MediaBlock, populateAuthors(), revalidateDelete(), revalidatePost() (+5 more)

### Community 46 - "AnalyticsTracker.tsx"
Cohesion: 0.16
Nodes (17): AnalyticsTracker(), currentTheme(), deviceClass(), safeHost(), SCROLL_MILESTONES, scrollPercent(), build(), classifyRoute() (+9 more)

### Community 47 - "ECI Live Results Scraper"
Cohesion: 0.13
Nodes (11): playwright@1.56.1, playwright, Candidate, ConstResult, PARTY_NAME_MAP, require, yearArg, main() (+3 more)

### Community 48 - "Media Components and Heroes"
Cohesion: 0.21
Nodes (6): Props, VideoMedia(), cssVariables, image3, Media, getMediaUrl()

### Community 49 - "ImportPredictions/index.tsx"
Cohesion: 0.31
Nodes (7): ImportPredictions(), ParsedFile, PredictorOption, BeforeDashboard(), SeedButton(), SuccessMessage(), ImportPredictionsResult

### Community 50 - "AdSense to OpenPanel Script"
Cohesion: 0.17
Nodes (14): args, catchUp, dateArg, dates, env(), github(), importDay(), loadState() (+6 more)

### Community 51 - "ElectionInsightsPanel/index.tsx"
Cohesion: 0.15
Nodes (13): ElectionResultsLoading(), StateLoading(), MapSkeleton(), ElectionAnalysisMapProps, ElectionInsights, ElectionInsightsPanelProps, FlippedSeat, PartyChange (+5 more)

### Community 52 - "node_modules_types_react_index_d_usestate"
Cohesion: 0.13
Nodes (16): Args, PageClient(), Page(), addRecentSearch(), categoryConfig, clearRecentSearches(), CommandPalette(), handleClearRecent() (+8 more)

### Community 53 - "Pages/index.ts"
Cohesion: 0.11
Nodes (21): @payloadcms/richtext-lexical, Archive, CallToAction, columnFields, Content, FormBlock, revalidateDelete(), revalidatePage() (+13 more)

### Community 55 - "shadcn Components Config"
Cohesion: 0.14
Nodes (13): aliases, components, utils, rsc, $schema, style, tailwind, baseColor (+5 more)

### Community 56 - "seed-up-data.mts"
Cohesion: 0.19
Nodes (10): ALLIANCES, __dirname, DISTRICT_RENAME, DISTRICT_ZONE, getZoneId(), getZoneName(), main(), normalizeDistrictName() (+2 more)

### Community 57 - "[assemblySlug]/page.tsx"
Cohesion: 0.08
Nodes (36): generateMetadata(), _getAssemblyData(), getAssemblyData(), PageProps, revalidate, dynamicParams, FormerSeatPage(), generateMetadata() (+28 more)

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

### Community 63 - "dotenv"
Cohesion: 0.10
Nodes (12): migrations, dotenv@16.4.7, dotenv, AUTHOR, POST_SLUGS, TARGET_SLUGS, bulletList(), heading() (+4 more)

### Community 64 - "events/index.ts"
Cohesion: 0.25
Nodes (18): AssemblyComparedProperties, AssemblyViewedProperties, ButtonClickedProperties, ElectionYearSelectedProperties, ErrorOccurredProperties, EventHandler, EventProperties, LinkClickedProperties (+10 more)

### Community 65 - "(payload)/layout.tsx"
Cohesion: 0.20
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

### Community 70 - "Country/index.tsx"
Cohesion: 0.20
Nodes (15): Country(), countryOptions, Select(), State(), stateOptions, SelectContent(), SelectItem(), SelectScrollDownButton() (+7 more)

### Community 71 - "node_modules_types_react_index_d"
Cohesion: 0.10
Nodes (18): @microsoft/clarity@1.0.2, @microsoft/clarity, PageClient(), Props, AdSlotProps, Window, ClarityProvider(), CommandPaletteContext (+10 more)

### Community 72 - "layout.ts"
Cohesion: 0.06
Nodes (43): AssemblyElectionData, buildElectionDataTable(), CandidateData, ElectionDataTableResponse, GET(), getElectionDataTable, getElectionYears, VoteTransferChartProps (+35 more)

### Community 73 - "extract_2017.py"
Cohesion: 0.11
Nodes (14): clean_name(), integer(), main(), one(), stat(), norm(), parse_summary_pdf(), parse_summary_sheet() (+6 more)

### Community 74 - "Deploy Job Permissions"
Cohesion: 0.20
Nodes (10): environment, if, name, needs, permissions, runs-on, deploy, permissions (+2 more)

### Community 75 - "[pageSlug]/page.tsx"
Cohesion: 0.12
Nodes (19): next, Args, PageClient(), dynamic, generateMetadata(), Page(), queryPageBySlug, RenderBlocks() (+11 more)

### Community 76 - "(home)/page.tsx"
Cohesion: 0.22
Nodes (10): baseUrl, getHomePageData, HomePage(), metadata, GET(), getPagesSitemap, GET(), getPredictionsSitemap (+2 more)

### Community 77 - "Build and Push Job"
Cohesion: 0.22
Nodes (9): if, name, needs, outputs, runs-on, build-and-push, image_digest, image_tag (+1 more)

### Community 78 - "Multi-State Implementation Fix Summary"
Cohesion: 0.08
Nodes (25): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Layer Summary, Build Test, Changes Made, Components Not Requiring Changes ✅ (+17 more)

### Community 79 - "states/index.ts"
Cohesion: 0.13
Nodes (21): HomePageClientProps, AssemblyData, DashboardClient(), DashboardClientProps, EXPLORE_CARDS, SnapshotResult, computeElectionSnapshot(), DashboardPage() (+13 more)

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

### Community 92 - "importMap.js"
Cohesion: 0.33
Nodes (6): @payloadcms/ui, BeforeLogin(), RowLabel(), HeaderClientProps, RowLabel(), Header

### Community 93 - "Workflow Change Detection"
Cohesion: 0.40
Nodes (5): name, outputs, runs-on, changes, app

### Community 94 - "Workflow Triggers"
Cohesion: 0.40
Nodes (5): on, push, workflow_dispatch, branches, paths

### Community 96 - "electionResults.ts"
Cohesion: 0.20
Nodes (13): buildDataset(), buildTallies(), DISTRICTS, DUMMY_RESULTS, ElectionResultsDataset, generateResult(), r(), NAMES (+5 more)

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
Cohesion: 0.18
Nodes (6): @payloadcms/next@3.68.4, @payloadcms/next, Args, GET, OPTIONS, POST

### Community 115 - "Election Predictions Implementation"
Cohesion: 0.15
Nodes (12): Collection Design, Commands, Current Imported Dataset, `election-predictions`, Election Predictions Implementation, Files Added, Future Imports, Import Script (+4 more)

### Community 116 - "Analytics Events Reference"
Cohesion: 0.14
Nodes (13): Analytics Events Reference, Assembly Interactions, Common Properties (all `trackClicked` calls), Common Properties (all `trackImpression` calls), Examples, Search Interactions, `trackClicked`, `trackImpression` (+5 more)

### Community 117 - "import-predictions/route.ts"
Cohesion: 0.33
Nodes (8): ImportRequestBody, maxDuration, POST(), importPredictions(), ImportPredictionsInput, normalizeImagePath(), normalizeText(), RawPredictionRecord

### Community 118 - "check_form20.py"
Cohesion: 0.21
Nodes (6): add_columns(), candidate_blocks(), candidate_rows(), main(), match(), number()

### Community 119 - "tracker.ts"
Cohesion: 0.14
Nodes (15): currentPageContext, identify(), normalizeProperties(), providers, registerProvider(), setUserProperties(), TrackOptions, trackWithLegacyProviders() (+7 more)

### Community 120 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 121 - "stateCodeToSlug"
Cohesion: 0.24
Nodes (10): next-sitemap@^4.2.3, next-sitemap, GET(), GET(), getAssembliesSitemap, GET(), getDistrictsSitemap, generateStaticParams() (+2 more)

### Community 122 - "seed-up-election-history.mts"
Cohesion: 0.24
Nodes (8): args, CsvRow, __dirname, dryRun, main(), normalizeParty(), PARTY_MAP, readCsv()

### Community 124 - "build_seat_map.py"
Cohesion: 0.36
Nodes (4): load(), main(), norm(), spell()

### Community 125 - "seed-up-election-history-historical.mts"
Cohesion: 0.29
Nodes (7): args, __dirname, dryRun, ExtractedRow, loadYear(), main(), YEARS

### Community 126 - "import-election-predictions.mts"
Cohesion: 0.28
Nodes (6): importSpec, main(), normalizeImagePath(), normalizeText(), RawPredictionFile, RawPredictionRecord

### Community 127 - "seed-blog-post-images.mts"
Cohesion: 0.43
Nodes (6): downloadImage(), main(), mimeToExt(), PixabayHit, POST_QUERIES, searchPixabay()

### Community 128 - "Request for the missing 2002 Uttar Pradesh result page (seat 403)"
Cohesion: 0.40
Nodes (4): Draft text, Request for the missing 2002 Uttar Pradesh result page (seat 403), What is missing, Where to ask

### Community 129 - "Theme/index.tsx"
Cohesion: 0.33
Nodes (9): initialContext, ThemeContext, ThemeProvider(), defaultTheme, getImplicitPreference(), themeLocalStorageKey, Theme, ThemeContextType (+1 more)

### Community 130 - "former-constituencies/[year]/page.tsx"
Cohesion: 0.25
Nodes (8): dynamicParams, FormerConstituenciesPage(), generateMetadata(), Props, resolve(), revalidate, FormerSeatRow, FormerSeatsTable()

### Community 131 - "election-results/page.tsx"
Cohesion: 0.31
Nodes (9): ElectionResultsPage(), generateMetadata(), Props, revalidate, buildLiveResultsDataset(), buildPartyTallies(), buildTickerItems(), LiveResultDoc (+1 more)

### Community 132 - "QuickViewContent.tsx"
Cohesion: 0.27
Nodes (8): AllianceData, CasteData, formatBreakdown(), getBlocType(), getLeaderImage(), QuickViewContent(), QuickViewContentProps, TwitterCardData

### Community 133 - "IndiaStats.org SEO Audit 2026"
Cohesion: 0.25
Nodes (8): Analytics Event System (src/analytics), GEO / AI Search Readiness, Thin Blog Content and Missing Authors (E-E-A-T), Core Web Vitals Performance Fixes, IndiaStats.org SEO Audit 2026, GA4 Double-firing Fix (GTM only), Server-rendered JSON-LD Structured Data, Sitemap Fixes (districtId mapping, lastmod)

### Community 134 - "State Configuration System (StateConfig registry)"
Cohesion: 0.25
Nodes (4): AI-generated Descriptions via AWS Bedrock, Adding a New State Guide, State Assembly GeoJSON Asset, State Config File Layer

### Community 135 - "push-db-schema.ts"
Cohesion: 0.38
Nodes (5): terraform-deploy.yml Deploy Pipeline (AGENTS.md account), Deployment via GHCR and dculus-infra, fixMissingSerialSequences(), fixOrphanedLockRels(), pushSchema()

### Community 136 - "CrewAI ConstituencyFlow Pipeline"
Cohesion: 0.29
Nodes (7): CrewAI ConstituencyFlow Pipeline, Plan: CrewAI Wikipedia Constituency Extractor, Gemma 4 via Local Ollama, MediaWiki Wikitext Fetch and mwparserfromhell Parsing, Scraper Pipeline (fetch, parse, normalize, validate, seed), Data Scraper README (Wikipedia to State Data), Collection to Wikipedia Source Mapping

### Community 137 - "parse_summaries"
Cohesion: 1.00
Nodes (3): parse_summaries(), grab(), one()

### Community 138 - "vitest"
Cohesion: 0.29
Nodes (6): vite-tsconfig-paths@5.1.4, @vitejs/plugin-react@4.5.2, vitest@3.2.3, vite-tsconfig-paths, @vitejs/plugin-react, vitest

### Community 139 - "assembly-map/page.tsx"
Cohesion: 0.38
Nodes (6): AssemblyMapPage(), generateMetadata(), getCasteData(), getMapStats(), Props, revalidate

### Community 140 - "caste-demographics/page.tsx"
Cohesion: 0.33
Nodes (6): CasteData, CasteDemographicsPage(), generateMetadata(), getCasteData(), Props, revalidate

### Community 141 - "StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels)"
Cohesion: 0.33
Nodes (5): Remove Hardcoded State/Party Data Plan, historyStartYear Replaces Hardcoded 1977 Filters, partyColors.ts Delegation to State Config, StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels), XCardPreview Config-driven Refactor

### Community 143 - "fix-authors-schema.mts"
Cohesion: 0.33
Nodes (4): postgres@3.4.9, postgres, connectionString, sql

### Community 145 - "assemblyRouting.ts"
Cohesion: 0.50
Nodes (4): ASSEMBLY_ROUTING_MAP, AssemblyRouteInfo, buildAssemblyUrl(), getAssemblyRoute()

## Ambiguous Edges - Review These
- `Public PayloadCMS REST API` → `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`  [AMBIGUOUS]
  public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **31 isolated node(s):** `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)`, `formatNumber Shared Utility (Indian compact notation)`, `getEnglishName Bilingual Name Utility` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1114 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `scripts` connect `Package Scripts` to `Wikidata Queries`, `Dev Package Dependencies`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **What connects `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation)` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPartyColor` be split into smaller, more focused modules?**
  _Cohesion score 0.11465892597968069 - nodes in this community are weakly interconnected._
- **Why does `next` connect `[pageSlug]/page.tsx` to `getPartyColor`, `AssemblyPageClient.tsx`, `election-results/page.tsx`, `electionPredictions.ts`, `Runtime Package Dependencies`, `Payload Config and Collections`, `Dev Package Dependencies`, `Card`, `lucide-react`, `former-constituencies/[year]/page.tsx`, `assembly-map/page.tsx`, `caste-demographics/page.tsx`, `cn`, `XCardPreview.tsx`, `[pageNumber]/page.tsx`, `AssemblyMap/index.tsx`, `Label`, `MapInner.tsx`, `getServerSideURL`, `Election Data Tables`, `getStateBySlug`, `CMS Seed Data`, `ElectionResultsMap/index.tsx`, `Rich Text and Links`, `Footer/config.ts`, `JsonLd.tsx`, `trackViewed`, `Post`, `next`, `getStateByCode`, `QuickViewContent.tsx`, `Payload Plugins`, `ElectionPredictionMap/index.tsx`, `Posts/index.ts`, `AnalyticsTracker.tsx`, `Media Components and Heroes`, `ElectionInsightsPanel/index.tsx`, `node_modules_types_react_index_d_usestate`, `Pages/index.ts`, `Layout and Select Controls`, `[assemblySlug]/page.tsx`, `(payload)/layout.tsx`, `Country/index.tsx`, `layout.ts`, `node_modules_types_react_index_d_useref`, `(home)/page.tsx`, `states/index.ts`, `SharePageClient.tsx`, `Update Predictor API`, `@payloadcms/next`, `import-predictions/route.ts`, `stateCodeToSlug`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `AssemblyPageClient.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05388471177944862 - nodes in this community are weakly interconnected._
- **Why does `start` connect `Wikidata Queries` to `Package Scripts`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Public PayloadCMS REST API` and `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._