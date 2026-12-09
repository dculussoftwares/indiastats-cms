# Graph Report - indiastats-cms  (2026-12-10)

## Corpus Check
- 1244 files · ~6,567,789 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 128 file(s) not represented in the graph (top: .csv 42, .xls 30, .log 19)

## Summary
- 3387 nodes · 8187 edges · 169 communities (151 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 117 edges (avg confidence: 0.87)
- Token cost: 310,324 input · 0 output

## Graph Freshness
- Built from commit: `5aef377b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- analytics/index.ts
- getPartyColor
- Card
- Payload Generated Types
- electionPredictions.ts
- Runtime Package Dependencies
- payload.config.ts
- Dev Package Dependencies
- node_modules_types_react_index_d
- json
- XCardPreview.tsx
- Layout and Select Controls
- [pageNumber]/page.tsx
- AdSense Import Workflow
- openpanel.ts
- Card/index.tsx
- AssemblyMap/index.tsx
- Label
- VoteTransferChart/index.tsx
- getServerSideURL
- cn
- getStateBySlug
- CMS Seed Data
- re
- Rich Text and Links
- Multi-State Design Specs
- JsonLd.tsx
- Card
- Batch Blog Seeding
- Wikipedia Scraper Agents
- local_districts/code/build.py
- Docker Build Workflow Steps
- Multi-State Fix Verification Report
- [assemblyId]/route.ts
- getStateByCode
- TypeScript Config
- Legacy Deploy Workflow
- test-x-post.mjs
- 8. Category findings
- Wiki Flow State Models
- Docker Compose Services
- Payload Plugins
- Wikitext Parsing
- ElectionPredictionMap/index.tsx
- Package Scripts
- ocr_pilot.py
- select.tsx
- ECI Live Results Scraper
- Media Components and Heroes
- ImportPredictions/index.tsx
- AdSense to OpenPanel Script
- link.ts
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
- seed-blog-posts.mts
- ConstituencyLeaderboard/index.tsx
- (payload)/layout.tsx
- Wikidata Queries
- Schema Migration Job
- Deploy Workflow Steps
- AdSense OAuth Script
- Link/index.tsx
- HeaderTheme/index.tsx
- layout.ts
- extract_2017.py
- Deploy Job Permissions
- [pageSlug]/page.tsx
- [slug]/page.tsx
- Build and Push Job
- Multi-State Implementation Fix Summary
- trackClicked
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
- @payloadcms/next
- Election Predictions Implementation
- trackImpression
- import-predictions/route.ts
- check_form20.py
- tracker.ts
- [...slug]/route.ts
- [districtSlug]/page.tsx
- (home)/page.tsx
- next.config.js
- csv
- AssemblyWinningHistories/index.tsx
- Code/Component.tsx
- dotenv
- Request for the missing 2002 Uttar Pradesh result page (seat 403)
- formerSeatMap.ts
- Findings
- excelExport.ts
- Button
- estimates/build.py
- Copy, code patches and off-site edits
- places.py
- SXO Analysis - indiastats.org (2026-12-09)
- UP caste / community data: feasibility (2026-12-06)
- states/index.ts
- Semantic Cluster / Keyword Audit - indiastats.org
- GEO / AI Search Readiness - indiastats.org (2026-12-09)
- Technical SEO findings: indiastats.org (2026-12-09)
- fix-authors-schema.mts
- @playwright/test
- UP community estimates (agent: caste/estimates, 2026-12-06)
- Schema.org audit - indiastats.org (2026-12-09)
- UP polling booths: feasibility and pilot (2026-12-06)
- econ_districts: UP district economy (BRIEF2 keys: businessSummary, economicMix, majorIndustries, topEmployers, localBusinessTypes)
- merge.py
- code_build.py
- UP seat economy / local info, seats up-ac001..up-ac200 (agent econ_seats_a)
- econ_seats_b: UP seats up-ac201..ac403 (knownBusinesses, no economicMix)
- UP gaps agent (2026-12-06)
- local_districts: UP district local information (2026-12-06)
- Content Quality / E-E-A-T audit: indiastats.org (2026-12-09)
- Performance / Core Web Vitals - indiastats.org (lab, 2026-12-09)
- Brief: UP "Economy & Local Information" (knownBusinesses), 2026-12-06
- UP district profiles
- UP electedMla (agent: mla)
- UP seat profiles (agent: seats)
- migrate-schema
- Action Plan: indiastats.org (audit 2026-12-09)
- Backlinks findings (Tier 0: Common Crawl + verify crawler; Moz/Bing/DataForSEO not configured)
- Visual / mobile audit (seo-visual)
- Fix kit — indiastats.org (audit 2026-12-09)
- UP pre-poll alliances 1993-2007
- BRIEF.md
- CONTEXT.md
- dotenv

## God Nodes (most connected - your core abstractions)
1. `payload` - 129 edges
2. `next` - 124 edges
3. `Card()` - 87 edges
4. `CardContent()` - 87 edges
5. `cn()` - 86 edges
6. `getPartyColor()` - 77 edges
7. `getServerSideURL()` - 61 edges
8. `lucide-react` - 58 edges
9. `trackClicked()` - 47 edges
10. `cleanName()` - 45 edges

## Surprising Connections (you probably didn't know these)
- `7. Top copy-paste fixes` --references--> `StateConfig`  [INFERRED]
  indiastats.org-audit/FULL-AUDIT-REPORT.md → src/config/states/types.ts
- `Security Considerations ✅` --references--> `getStateByCode()`  [INFERRED]
  docs/archive/VERIFICATION_REPORT.md → src/config/states/index.ts
- `2. ElectionInsightsPanel Component ✅` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_FIX_SUMMARY.md → src/components/providers/StateProvider.tsx
- `4. BoothsPageClient ✅` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_FIX_SUMMARY.md → src/components/providers/StateProvider.tsx
- `Root Cause` --references--> `useStateConfig()`  [INFERRED]
  docs/archive/MULTI_STATE_FIX_SUMMARY.md → src/components/providers/StateProvider.tsx

## Import Cycles
- 2-file cycle: `src/blocks/Banner/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/Banner/Component.tsx`
- 2-file cycle: `src/blocks/MediaBlock/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/MediaBlock/Component.tsx`
- 2-file cycle: `src/blocks/CallToAction/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/CallToAction/Component.tsx`

## Hyperedges (group relationships)
- **Blog Batch 2 Publishing Pipeline** — docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_lexical_helpers, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_seed_script, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_pexels_script [EXTRACTED 1.00]
- **New State Onboarding (config, assets, data sourcing)** — docs_adding_new_state_state_config_file, docs_adding_new_state_geojson_map, docs_adding_new_state_statecode_partitioning, data_scraper_readme_agent_pipeline, docs_superpowers_plans_2026_06_02_remove_hardcoded_data_single_source_of_truth [INFERRED 0.75]
- **Config-Driven Multi-State Rollout** — docs_superpowers_specs_2026_06_02_remove_hardcoded_data_design_stateconfig, docs_uttar_pradesh_data_requirements_up_state_config, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_browse_by_state, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_bloc_cards [INFERRED 0.85]

## Communities (169 total, 18 thin omitted)

### Community 0 - "analytics/index.ts"
Cohesion: 0.11
Nodes (40): BUTTON_NAMES, ButtonName, CONTENT_TYPES, ContentType, ERROR_SEVERITY, ERROR_TYPES, ErrorSeverity, ErrorType (+32 more)

### Community 1 - "getPartyColor"
Cohesion: 0.14
Nodes (35): ClosestMarginByPartyCard(), ContestIntensityCard(), DistrictDominanceCard(), DepositGauge(), LostDepositsCard(), PluralityWinnersCard(), RunnerUpCard(), SecondPlaceCard() (+27 more)

### Community 2 - "Card"
Cohesion: 0.07
Nodes (37): lucide-react, recharts, AllianceData, Assembly, CasteData, DistrictData, DistrictPageClientProps, ElectionData (+29 more)

### Community 3 - "Payload Generated Types"
Cohesion: 0.03
Nodes (66): Alliance, AlliancesSelect, ArchiveBlockSelect, AssembliesSelect, Assembly, Auth, AuthorsSelect, Booth (+58 more)

### Community 4 - "electionPredictions.ts"
Cohesion: 0.10
Nodes (31): GET(), revalidate, ElectionPredictionsListingPage(), generateMetadata(), getStatePredictors, latestForecastYear(), Props, revalidate (+23 more)

### Community 5 - "Runtime Package Dependencies"
Cohesion: 0.04
Nodes (55): dependencies, class-variance-authority@^0.7.0, clsx@^2.1.1, cross-env@^7.0.3, dotenv@16.4.7, geist@^1.3.0, graphql@^16.8.2, html-to-image@1.11.13 (+47 more)

### Community 6 - "payload.config.ts"
Cohesion: 0.07
Nodes (28): payload, ARR, main(), main(), anyone(), authenticated(), isAuthenticated, Alliances (+20 more)

### Community 7 - "Dev Package Dependencies"
Cohesion: 0.05
Nodes (51): description, devDependencies, autoprefixer@^10.4.19, copyfiles@^2.4.1, eslint@^9.16.0, eslint-config-next@15.4.7, @eslint/eslintrc@^3.2.0, jsdom@26.1.0 (+43 more)

### Community 8 - "node_modules_types_react_index_d"
Cohesion: 0.10
Nodes (27): AllianceData, AssemblyData, AssemblyPageClient(), AssemblyPageClientProps, Candidate, CasteData, ElectionYear, formatNumber() (+19 more)

### Community 9 - "json"
Cohesion: 0.10
Nodes (14): llm(), api(), call(), source_text(), fetch(), llama(), ask(), get() (+6 more)

### Community 10 - "XCardPreview.tsx"
Cohesion: 0.13
Nodes (66): generateStaticParams(), Badge(), BlocSection(), cardBase, CardData, CASTE_COLORS, CasteSection(), cleanName() (+58 more)

### Community 11 - "Layout and Select Controls"
Cohesion: 0.14
Nodes (20): metadata, RootLayout(), generateMetadata(), Logo(), Props, OrganizationJsonLd(), WebsiteJsonLd(), CASTE_DEMOGRAPHICS_STATES (+12 more)

### Community 12 - "[pageNumber]/page.tsx"
Cohesion: 0.15
Nodes (20): Page(), Args, generateMetadata(), Page(), revalidate, revalidate, defaultCollectionLabels, defaultLabels (+12 more)

### Community 13 - "AdSense Import Workflow"
Cohesion: 0.04
Nodes (44): concurrency, cancel-in-progress, group, description, required, type, ADSENSE_ACCOUNT, ADSENSE_IMPORT_START_DATE (+36 more)

### Community 14 - "openpanel.ts"
Cohesion: 0.16
Nodes (15): getOp(), isOpenPanelEnabled(), OPENPANEL_API_URL, OPENPANEL_CLIENT_ID, OPENPANEL_DNT_FILTER, OPENPANEL_OPTIONS, OPENPANEL_SCRIPT_URL, openPanelAllowed() (+7 more)

### Community 15 - "Card/index.tsx"
Cohesion: 0.21
Nodes (8): RelatedPosts(), RelatedPostsProps, Card(), CardPostData, Props, Props, useClickableCard(), UseClickableCardType

### Community 16 - "AssemblyMap/index.tsx"
Cohesion: 0.08
Nodes (31): AssemblyMap(), getAssemblyId(), onEachFeature(), styleFeature(), AssemblyMapProps, CASTE_COLORS, CasteDataMap, getAllianceColor() (+23 more)

### Community 17 - "Label"
Cohesion: 0.25
Nodes (14): @payloadcms/plugin-form-builder, react-hook-form, Checkbox(), countryOptions, Email(), Error(), Message(), Number() (+6 more)

### Community 18 - "VoteTransferChart/index.tsx"
Cohesion: 0.25
Nodes (6): AlluvialColumn(), Point, TooltipState, VoteTransferChart(), makeGetColor(), truncateLabel()

### Community 19 - "getServerSideURL"
Cohesion: 0.07
Nodes (38): next, next-sitemap, baseUrl, metadata, baseUrl, metadata, GET(), getAssembliesSitemap (+30 more)

### Community 20 - "cn"
Cohesion: 0.09
Nodes (31): ElectionDataPage(), metadata, renderCasteCell(), metadata, XCardLayout(), renderCasteCell(), AssemblyElectionData, CandidateData (+23 more)

### Community 21 - "getStateBySlug"
Cohesion: 0.15
Nodes (17): AssemblyMapPage(), generateMetadata(), getCasteData(), getMapStats(), Props, revalidate, ElectionResultsPage(), generateMetadata() (+9 more)

### Community 22 - "CMS Seed Data"
Cohesion: 0.11
Nodes (20): maxDuration, POST(), contactForm, contact(), ContactArgs, home(), HomeArgs, image1 (+12 more)

### Community 23 - "re"
Cohesion: 0.10
Nodes (23): fields(), field(), fix(), num(), wl(), short(), _env(), grounded() (+15 more)

### Community 24 - "Rich Text and Links"
Cohesion: 0.13
Nodes (22): ArchiveBlock(), BannerBlock(), Props, CallToActionBlock(), ContentBlock(), FormBlock(), FormBlockType, fields (+14 more)

### Community 25 - "Multi-State Design Specs"
Cohesion: 0.08
Nodes (25): Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation), formatNumber Shared Utility (Indian compact notation), getEnglishName Bilingual Name Utility, getServerSideURL Replaces Inline baseUrl, Phase 3 Performance (OG asset caching, Cache-Control, DB-level filtering), Codebase Cleanup Implementation Plan, Skeleton and SectionAccent UI Primitives, [stateSlug] error.tsx and loading.tsx Resilience (+17 more)

### Community 26 - "JsonLd.tsx"
Cohesion: 0.10
Nodes (24): AboutPage(), baseUrl, formatNumber(), getStats(), metadata, STATE_COVERAGE_LINES, baseUrl, metadata (+16 more)

### Community 27 - "Card"
Cohesion: 0.11
Nodes (44): DistrictPageClient(), AllianceSeat, AllianceSummary(), AllianceSummaryProps, CasteComparisonTable(), CasteComparisonTableProps, CasteData, RANK_COLORS (+36 more)

### Community 28 - "Batch Blog Seeding"
Cohesion: 0.16
Nodes (19): BlogPostSeed, bulletList(), heading(), LexicalNode, listItem(), paragraph(), richText(), text() (+11 more)

### Community 29 - "Wikipedia Scraper Agents"
Cohesion: 0.18
Nodes (6): make_list_agent(), fetch_one(), fetch_wikipedia_wikitext(), fetch_wikitext(), search_and_fetch_wikipedia(), search_wikipedia_title()

### Community 30 - "local_districts/code/build.py"
Cohesion: 0.08
Nodes (9): parse_lists(), t_ctx_bad(), wp_url(), cat(), P, relevant(), sections(), text() (+1 more)

### Community 31 - "Docker Build Workflow Steps"
Cohesion: 0.09
Nodes (23): with, build-args, cache-from, cache-to, context, filters, ignore-versions, images (+15 more)

### Community 32 - "Multi-State Fix Verification Report"
Cohesion: 0.05
Nodes (37): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Backend Verification ✅, API Calls with stateCode ✅, Backward Compatibility ✅, Code Verification ✅ (+29 more)

### Community 33 - "[assemblyId]/route.ts"
Cohesion: 0.07
Nodes (33): GET(), getAlliances, buildAssemblyInfo(), GET(), getAssemblyInfo, buildBooth(), GET(), getBooth (+25 more)

### Community 34 - "getStateByCode"
Cohesion: 0.07
Nodes (26): compat, __dirname, eslintConfig, __filename, generateRoutingMap(), stateCodeToSlug(), _fontBold, _fontRegular (+18 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+14 more)

### Community 36 - "Legacy Deploy Workflow"
Cohesion: 0.09
Nodes (21): environment, name, runs-on, steps, GH_TOKEN, VERSION, version, jobs (+13 more)

### Community 37 - "test-x-post.mjs"
Cohesion: 0.12
Nodes (13): appClient, args, assemblyId, assemblyIdx, __dirname, DISTRICT_MAP, districtId, dryRun (+5 more)

### Community 38 - "8. Category findings"
Cohesion: 0.11
Nodes (18): 1. Executive verdict, 2. Coverage and data limitations, 3. Weighted score breakdown, 4. Keyword opportunities and questions, 5. Competitor snapshot, 6. AI and agent readiness, 7. Top copy-paste fixes, 8. Category findings (+10 more)

### Community 39 - "Wiki Flow State Models"
Cohesion: 0.13
Nodes (5): _parse_constituency_data(), ConstituencyRecord, ElectionResult, WikidataItem, WikiFlowState

### Community 40 - "Docker Compose Services"
Cohesion: 0.10
Nodes (20): driver, command, image, logging, ports, volumes, command, depends_on (+12 more)

### Community 41 - "Payload Plugins"
Cohesion: 0.11
Nodes (15): @payloadcms/plugin-nested-docs@3.68.4, @payloadcms/plugin-redirects@3.68.4, @payloadcms/plugin-search@3.68.4, @payloadcms/storage-azure@3.68.4, @payloadcms/storage-s3@3.68.4, @payloadcms/plugin-nested-docs, @payloadcms/plugin-redirects, @payloadcms/plugin-search (+7 more)

### Community 42 - "Wikitext Parsing"
Cohesion: 0.12
Nodes (9): make_detail_agent(), _clean(), extract_election_years_from_text(), extract_links(), extract_plain_text(), parse_constituency_infobox(), parse_constituency_list_table(), parse_infobox() (+1 more)

### Community 43 - "ElectionPredictionMap/index.tsx"
Cohesion: 0.05
Nodes (68): react-leaflet@5.0.0, react-leaflet, Popup, ElectionPredictionMap(), toggleHighlight(), ElectionPredictionMapProps, ForecastBar(), getDisplayText() (+60 more)

### Community 44 - "Package Scripts"
Cohesion: 0.09
Nodes (22): scripts, build, dev, dev:next, dev:prod, eci:push, generate:importmap, generate:types (+14 more)

### Community 45 - "ocr_pilot.py"
Cohesion: 0.28
Nodes (8): columns(), page_stations(), peaks(), prep(), words(), bands(), ocr(), page()

### Community 46 - "select.tsx"
Cohesion: 0.22
Nodes (15): Country(), Select(), State(), SelectContent(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton() (+7 more)

### Community 47 - "ECI Live Results Scraper"
Cohesion: 0.13
Nodes (11): playwright@1.56.1, playwright, Candidate, ConstResult, PARTY_NAME_MAP, require, yearArg, main() (+3 more)

### Community 48 - "Media Components and Heroes"
Cohesion: 0.16
Nodes (11): AdminBar(), collectionLabels, Title(), ImageMedia(), Props, VideoMedia(), cssVariables, image3 (+3 more)

### Community 49 - "ImportPredictions/index.tsx"
Cohesion: 0.31
Nodes (7): ImportPredictions(), ParsedFile, PredictorOption, BeforeDashboard(), SeedButton(), SuccessMessage(), ImportPredictionsResult

### Community 50 - "AdSense to OpenPanel Script"
Cohesion: 0.17
Nodes (14): args, catchUp, dateArg, dates, env(), github(), importDay(), loadState() (+6 more)

### Community 51 - "link.ts"
Cohesion: 0.10
Nodes (23): @payloadcms/richtext-lexical, Archive, CallToAction, columnFields, Content, FormBlock, revalidateDelete(), revalidatePage() (+15 more)

### Community 52 - "node_modules_types_react_index_d_usestate"
Cohesion: 0.07
Nodes (28): formatNumber(), HomePageClient(), StatCounter(), useAnimatedCounter(), Args, PageClient(), generateMetadata(), Page() (+20 more)

### Community 53 - "Pages/index.ts"
Cohesion: 0.13
Nodes (13): @payloadcms/plugin-seo, authenticatedOrPublished(), Banner, Code, MediaBlock, populateAuthors(), revalidateDelete(), revalidatePost() (+5 more)

### Community 55 - "shadcn Components Config"
Cohesion: 0.14
Nodes (13): aliases, components, utils, rsc, $schema, style, tailwind, baseColor (+5 more)

### Community 56 - "seed-up-data.mts"
Cohesion: 0.07
Nodes (31): importSpec, main(), normalizeImagePath(), normalizeText(), RawPredictionFile, RawPredictionRecord, ALLIANCES, __dirname (+23 more)

### Community 57 - "[assemblySlug]/page.tsx"
Cohesion: 0.09
Nodes (34): ElectionAnalysisPage(), generateMetadata(), Props, dynamicParams, FormerSeatPage(), generateMetadata(), Props, resolve() (+26 more)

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

### Community 64 - "ConstituencyLeaderboard/index.tsx"
Cohesion: 0.14
Nodes (13): GET(), getElectionAnalysis, ConstituencyLeaderboardProps, Tab, TABS, GenderDistrictChartProps, Block, buildBlocks() (+5 more)

### Community 65 - "(payload)/layout.tsx"
Cohesion: 0.20
Nodes (3): importMap, Args, Args

### Community 66 - "Wikidata Queries"
Cohesion: 0.28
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

### Community 70 - "Link/index.tsx"
Cohesion: 0.25
Nodes (11): CMSLink(), CMSLinkType, Media(), HeaderNav(), HighImpactHero(), LowImpactHero(), LowImpactHeroType, MediumImpactHero() (+3 more)

### Community 71 - "HeaderTheme/index.tsx"
Cohesion: 0.10
Nodes (25): PageClient(), PageClient(), PageClient(), PageClient(), PostAnalytics, ClarityProvider(), CommandPaletteContext, CommandPaletteContextType (+17 more)

### Community 72 - "layout.ts"
Cohesion: 0.06
Nodes (43): AssemblyElectionData, buildElectionDataTable(), CandidateData, ElectionDataTableResponse, GET(), getElectionDataTable, getElectionYears, VoteTransferChartProps (+35 more)

### Community 73 - "extract_2017.py"
Cohesion: 0.12
Nodes (14): clean_name(), integer(), main(), one(), stat(), norm(), parse_summary_pdf(), parse_summary_sheet() (+6 more)

### Community 74 - "Deploy Job Permissions"
Cohesion: 0.22
Nodes (9): if, name, needs, permissions, runs-on, deploy, permissions, contents (+1 more)

### Community 75 - "[pageSlug]/page.tsx"
Cohesion: 0.12
Nodes (21): Args, dynamic, generateMetadata(), Page(), queryPageBySlug, RenderBlocks(), PayloadRedirects(), Props (+13 more)

### Community 76 - "[slug]/page.tsx"
Cohesion: 0.17
Nodes (15): Args, generateMetadata(), Post(), queryPostBySlug, revalidate, AdSlot(), AdSlotProps, RESERVED_HEIGHT (+7 more)

### Community 77 - "Build and Push Job"
Cohesion: 0.22
Nodes (9): if, name, needs, outputs, runs-on, build-and-push, image_digest, image_tag (+1 more)

### Community 78 - "Multi-State Implementation Fix Summary"
Cohesion: 0.08
Nodes (25): 1. AssemblyMap Component ✅, 2. ElectionInsightsPanel Component ✅, 3. CasteDemographicsClient ✅, 4. BoothsPageClient ✅, API Layer Summary, Build Test, Changes Made, Components Not Requiring Changes ✅ (+17 more)

### Community 79 - "trackClicked"
Cohesion: 0.12
Nodes (26): Assembly Interactions, Common Properties (all `trackClicked` calls), Search Interactions, `trackClicked`, UI Interactions, html-to-image, ClickedEvent, trackClicked() (+18 more)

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
Cohesion: 0.08
Nodes (34): Common Properties (all `trackViewed` calls), Content Views, Page Views, `trackViewed`, trackViewed(), ViewedEvent, setPageContext(), metadata (+26 more)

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
Cohesion: 0.08
Nodes (23): main(), parse_detailed(), parse_summaries(), grab(), numbers(), result(), main(), parse_detailed() (+15 more)

### Community 91 - "Deploy Environment Variables"
Cohesion: 0.33
Nodes (6): DATABASE_URI, GH_TOKEN, NEXT_PUBLIC_SERVER_URL, PAYLOAD_SECRET, SHA, env

### Community 92 - "importMap.js"
Cohesion: 0.33
Nodes (6): @payloadcms/ui, BeforeLogin(), RowLabel(), HeaderClientProps, RowLabel(), Header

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
Cohesion: 0.18
Nodes (24): BoothPageClient(), BoothPageClientProps, BoothPage(), generateMetadata(), loadBooth(), Props, shortAddress(), BoothsPageClientProps (+16 more)

### Community 99 - "Update Predictor API"
Cohesion: 0.50
Nodes (4): maxDuration, normalizeImagePath(), POST(), UpdatePredictorBody

### Community 100 - "MapInner.tsx"
Cohesion: 0.19
Nodes (11): TamilNaduGeoJson, ElectionAnalysisMap, MapSkeleton(), acToId(), ConstituencyPopup(), ElectionAnalysisMapInner(), ElectionAnalysisMapProps, GeoLayer() (+3 more)

### Community 101 - "X Daily Post - Sequential Template Implementation"
Cohesion: 0.13
Nodes (14): Automated Schedule (Can be enabled), Card URLs, Environment Variables, Example Posting Sequence, Future Enhancements, How It Works, Implementation Details, Overview (+6 more)

### Community 103 - "engines"
Cohesion: 0.19
Nodes (7): @radix-ui/react-tooltip@1.2.8, react-dom@19.2.1, engines, node, pnpm, @radix-ui/react-tooltip, react-dom

### Community 114 - "@payloadcms/next"
Cohesion: 0.18
Nodes (6): @payloadcms/next@3.68.4, @payloadcms/next, Args, GET, OPTIONS, POST

### Community 115 - "Election Predictions Implementation"
Cohesion: 0.15
Nodes (12): Collection Design, Commands, Current Imported Dataset, `election-predictions`, Election Predictions Implementation, Files Added, Future Imports, Import Script (+4 more)

### Community 116 - "trackImpression"
Cohesion: 0.28
Nodes (7): Analytics Events Reference, Common Properties (all `trackImpression` calls), Examples, `trackImpression`, TypeScript Event Types, ImpressionEvent, trackImpression()

### Community 117 - "import-predictions/route.ts"
Cohesion: 0.33
Nodes (8): ImportRequestBody, maxDuration, POST(), importPredictions(), ImportPredictionsInput, normalizeImagePath(), normalizeText(), RawPredictionRecord

### Community 118 - "check_form20.py"
Cohesion: 0.22
Nodes (6): add_columns(), candidate_blocks(), candidate_rows(), main(), match(), number()

### Community 119 - "tracker.ts"
Cohesion: 0.08
Nodes (36): vitest@3.2.3, vitest, AnalyticsTracker(), currentTheme(), deviceClass(), reportWebVital(), safeHost(), SCROLL_MILESTONES (+28 more)

### Community 120 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 121 - "[districtSlug]/page.tsx"
Cohesion: 0.20
Nodes (13): DistrictPage(), _getDistrictData(), getDistrictData(), PageProps, revalidate, escapeRegExp(), formatDate(), getPublishedPosts (+5 more)

### Community 122 - "(home)/page.tsx"
Cohesion: 0.39
Nodes (5): baseUrl, getHomePageData, HomePage(), metadata, DataCatalogJsonLd()

### Community 124 - "csv"
Cohesion: 0.13
Nodes (16): norm(), sim(), tc(), tok_sim(), _env(), fmt(), llama(), load() (+8 more)

### Community 125 - "AssemblyWinningHistories/index.tsx"
Cohesion: 0.33
Nodes (5): AssemblyWinningHistories(), AssemblyWinningHistoriesProps, ElectionYear, getLeaderImage(), PartyWinHistory

### Community 126 - "Code/Component.tsx"
Cohesion: 0.31
Nodes (6): Code(), Props, CodeBlock(), CodeBlockProps, Props, CopyButton()

### Community 127 - "dotenv"
Cohesion: 0.14
Nodes (12): main(), FIX, HELD, main(), readCsv(), KEYS, main(), stable() (+4 more)

### Community 128 - "Request for the missing 2002 Uttar Pradesh result page (seat 403)"
Cohesion: 0.40
Nodes (4): Draft text, Request for the missing 2002 Uttar Pradesh result page (seat 403), What is missing, Where to ask

### Community 129 - "formerSeatMap.ts"
Cohesion: 0.12
Nodes (22): AssemblyPage(), buildAssemblyDescription(), cleanBilingual(), generateMetadata(), _getAssemblyData(), getAssemblyData(), PageProps, revalidate (+14 more)

### Community 130 - "Findings"
Cohesion: 0.17
Nodes (11): C1 (Critical/gate). Programmatic page volume over the 50-page hard stop, Findings, H1 (High). `now` used as lastmod: the 2026-12-06 values are fabricated freshness, H2 (High). Prediction pages: UP entries duplicate TN content, H3 (High, coverage). State home pages missing from sitemap and unoptimized, L1 (Low). Missing/other, M1 (Medium). Stale-looking static lastmods, M2 (Medium). Election-analysis year coverage (+3 more)

### Community 131 - "excelExport.ts"
Cohesion: 0.33
Nodes (6): handleExport(), ExcelExportOptions, ExcelExportRow, exportToExcel(), FlatElectionRow, flattenElectionDataForExcel()

### Community 132 - "Button"
Cohesion: 0.14
Nodes (16): NotFound(), QuickViewContent, TwitterCardModal(), TwitterCardModalProps, AllianceData, AssemblyData, CasteData, formatBreakdown() (+8 more)

### Community 133 - "estimates/build.py"
Cohesion: 0.25
Nodes (5): dist_rows(), pct(), url_sc(), url_st(), vals()

### Community 134 - "Copy, code patches and off-site edits"
Cohesion: 0.18
Nodes (10): 1. Stale homepage link (High, 5 min), 2. Post image doubled host (High, 5 min), 3. UP districts tagged "Tamil Nadu" (High, 15 min), 4. Homepage DataCatalog count (High, 10 min), 5. About page (High), 6. Predictions sitemap / pages (High), 7. Post caching (Medium), 8. Answer-first block for assembly pages (Medium) (+2 more)

### Community 135 - "places.py"
Cohesion: 0.31
Nodes (6): cands(), extent(), strip_refs(), district_of(), get_page(), main()

### Community 136 - "SXO Analysis - indiastats.org (2026-12-09)"
Cohesion: 0.20
Nodes (9): Gap analysis (target = constituency page; sitewide weighting), Headline finding: page-type mismatch (HIGH to CRITICAL), Limitations, Persona scoring (Relevance/Clarity/Trust/Action, 25 each), Prioritized recommendations (weakest persona first), SERP analysis (WebSearch; live Google PAA/AIO not observable), SERP Features & Question Signals, SXO Analysis - indiastats.org (2026-12-09) (+1 more)

### Community 137 - "UP caste / community data: feasibility (2026-12-06)"
Cohesion: 0.22
Nodes (8): Cannot be done, Files, Source I rejected, Target shape (TN), UP caste / community data: feasibility (2026-12-06), What could fill the schema, if wanted, What exists, Why seat-level cannot be filled credibly

### Community 139 - "states/index.ts"
Cohesion: 0.12
Nodes (22): HomePageClientProps, AssemblyData, DashboardClient(), DashboardClientProps, EXPLORE_CARDS, SnapshotResult, computeElectionSnapshot(), DashboardPage() (+14 more)

### Community 140 - "Semantic Cluster / Keyword Audit - indiastats.org"
Cohesion: 0.22
Nodes (8): Cannibalization, Caveats, Competitor Snapshot, Content Gap Matrix, Hub and Spoke, Keyword Opportunity Table, PAA / Questions (question-mining fallback), Semantic Cluster / Keyword Audit - indiastats.org

### Community 141 - "GEO / AI Search Readiness - indiastats.org (2026-12-09)"
Cohesion: 0.22
Nodes (8): AI crawler access (robots.txt, live == raw), Citability (SSR is good: all content in initial HTML), GEO / AI Search Readiness - indiastats.org (2026-12-09), llms.txt, Off-Site Entity Consistency, Platform readiness (qualitative; no paid measurement), Search & Entity Grounding Check (WebSearch Proxy), Top 5 changes

### Community 142 - "Technical SEO findings: indiastats.org (2026-12-09)"
Cohesion: 0.22
Nodes (8): Category status, Good, High, Issues, Low, Medium, Technical SEO findings: indiastats.org (2026-12-09), Why static crawl reaches only 22 of 1,449 URLs

### Community 143 - "fix-authors-schema.mts"
Cohesion: 0.33
Nodes (4): postgres@3.4.9, postgres, connectionString, sql

### Community 145 - "UP community estimates (agent: caste/estimates, 2026-12-06)"
Cohesion: 0.25
Nodes (7): Bottom line, Coverage and limits, Files, Fit to CasteCensus (rank1..rank5 Caste + Percentage), Sources (all Census of India 2011, ORGI, Govt Open Data), Spot-checks (verified), UP community estimates (agent: caste/estimates, 2026-12-06)

### Community 146 - "Schema.org audit - indiastats.org (2026-12-09)"
Cohesion: 0.25
Nodes (7): Detected, Fix files (fixes/schema/), Issues, Missing opportunities, Schema.org audit - indiastats.org (2026-12-09), Score breakdown, TO CONFIRM (omitted from fixes)

### Community 147 - "UP polling booths: feasibility and pilot (2026-12-06)"
Cohesion: 0.29
Nodes (6): Decision needed from user, Estimate for all 403 seats, Pilot result (`pilot_booths.csv`, 1,253 rows, 3 seats), Sources checked, TN shape (target), UP polling booths: feasibility and pilot (2026-12-06)

### Community 148 - "econ_districts: UP district economy (BRIEF2 keys: businessSummary, economicMix, majorIndustries, topEmployers, localBusinessTypes)"
Cohesion: 0.29
Nodes (6): Confidence, Coverage (of 75), econ_districts: UP district economy (BRIEF2 keys: businessSummary, economicMix, majorIndustries, topEmployers, localBusinessTypes), Known limits, Sources, Spot-checks (against source)

### Community 149 - "merge.py"
Cohesion: 0.43
Nodes (5): clean_item(), get(), merge_lists(), nm(), read()

### Community 152 - "code_build.py"
Cohesion: 0.47
Nodes (3): inSrc(), norm(), mix()

### Community 153 - "UP seat economy / local info, seats up-ac001..up-ac200 (agent econ_seats_a)"
Cohesion: 0.33
Nodes (5): Coverage (200 seats), Limits, Method (scripts here, all resumable, cache in cache/), Spot checks vs source (fetched wikitext), UP seat economy / local info, seats up-ac001..up-ac200 (agent econ_seats_a)

### Community 154 - "econ_seats_b: UP seats up-ac201..ac403 (knownBusinesses, no economicMix)"
Cohesion: 0.33
Nodes (5): Coverage (203 seats), econ_seats_b: UP seats up-ac201..ac403 (knownBusinesses, no economicMix), Limits, Method, Spot-checks

### Community 155 - "UP gaps agent (2026-12-06)"
Cohesion: 0.33
Nodes (5): 1. Missing lastElectionVoters (11 seats), 2. 2002 seat 403 Muzaffarabad, 3. 2027 live-election-results pre-create, Spot checks, UP gaps agent (2026-12-06)

### Community 156 - "local_districts: UP district local information (2026-12-06)"
Cohesion: 0.33
Nodes (5): Coverage (districts with at least one item / total items), Known gaps / limits, local_districts: UP district local information (2026-12-06), Method (code/), Spot-checks (verified against fetched sources)

### Community 157 - "Content Quality / E-E-A-T audit: indiastats.org (2026-12-09)"
Cohesion: 0.33
Nodes (5): Caveat, Content Quality / E-E-A-T audit: indiastats.org (2026-12-09), Cross-page fact contradictions, Programmatic assessment (1,274 assembly pages), Top issues

### Community 158 - "Performance / Core Web Vitals - indiastats.org (lab, 2026-12-09)"
Cohesion: 0.33
Nodes (5): Findings, Performance / Core Web Vitals - indiastats.org (lab, 2026-12-09), Prioritized actions (impact), Results, Verify / falsify

### Community 159 - "Brief: UP "Economy & Local Information" (knownBusinesses), 2026-12-06"
Cohesion: 0.40
Nodes (4): Brief: UP "Economy & Local Information" (knownBusinesses), 2026-12-06, Hard rules, Sources (free): Wikipedia/MediaWiki API, Wikidata, Census of India 2011 (District Census Handbooks / PCA: main workers by category -> economicMix), UP One District One Product (ODOP) list, UP govt / MSME / UPSIDA industrial-area pages, Indian Railways/AAI/NHAI pages via Wikipedia, AICTE/UGC/NMC lists via Wikipedia, web search for gaps., Target shape (the page reads ALL keys; every list must be an array, summary a string)

### Community 160 - "UP district profiles"
Cohesion: 0.40
Nodes (4): Confidence, Gaps, Method, UP district profiles

### Community 161 - "UP electedMla (agent: mla)"
Cohesion: 0.40
Nodes (4): Checks, Files, TN shape (reference), UP electedMla (agent: mla)

### Community 162 - "UP seat profiles (agent: seats)"
Cohesion: 0.40
Nodes (4): Coverage (403 seats), Known gaps / caveats, Pipeline (all steps cached under cache/, resumable), UP seat profiles (agent: seats)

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

### Community 168 - "UP pre-poll alliances 1993-2007"
Cohesion: 0.50
Nodes (3): Caveats, Per year, UP pre-poll alliances 1993-2007

### Community 175 - "dotenv"
Cohesion: 0.11
Nodes (11): migrations, dotenv, AUTHOR, POST_SLUGS, downloadImage(), main(), mimeToExt(), PixabayHit (+3 more)

## Ambiguous Edges - Review These
- `Public PayloadCMS REST API` → `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`  [AMBIGUOUS]
  public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **31 isolated node(s):** `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Thin Blog Content and Missing Authors (E-E-A-T)`, `Core Web Vitals Performance Fixes`, `Sitemap Fixes (districtId mapping, lastmod)` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1363 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `scripts` connect `Package Scripts` to `Wikidata Queries`, `Dev Package Dependencies`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **What connects `constituency-wiki-flow`, `Hex Key Text File (6dee7159...)`, `Thin Blog Content and Missing Authors (E-E-A-T)` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `analytics/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10549645390070922 - nodes in this community are weakly interconnected._
- **Why does `start` connect `Wikidata Queries` to `Package Scripts`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Should `getPartyColor` be split into smaller, more focused modules?**
  _Cohesion score 0.13636363636363635 - nodes in this community are weakly interconnected._
- **Why does `next` connect `getServerSideURL` to `formerSeatMap.ts`, `Card`, `getPartyColor`, `Button`, `Runtime Package Dependencies`, `payload.config.ts`, `Dev Package Dependencies`, `node_modules_types_react_index_d`, `electionPredictions.ts`, `XCardPreview.tsx`, `Layout and Select Controls`, `[pageNumber]/page.tsx`, `states/index.ts`, `Card/index.tsx`, `AssemblyMap/index.tsx`, `cn`, `getStateBySlug`, `CMS Seed Data`, `Rich Text and Links`, `JsonLd.tsx`, `Card`, `[assemblyId]/route.ts`, `getStateByCode`, `Payload Plugins`, `ElectionPredictionMap/index.tsx`, `select.tsx`, `Media Components and Heroes`, `link.ts`, `node_modules_types_react_index_d_usestate`, `Pages/index.ts`, `[assemblySlug]/page.tsx`, `ConstituencyLeaderboard/index.tsx`, `(payload)/layout.tsx`, `Link/index.tsx`, `HeaderTheme/index.tsx`, `layout.ts`, `[pageSlug]/page.tsx`, `[slug]/page.tsx`, `SharePageClient.tsx`, `booths/page.tsx`, `Update Predictor API`, `MapInner.tsx`, `@payloadcms/next`, `import-predictions/route.ts`, `tracker.ts`, `[districtSlug]/page.tsx`, `(home)/page.tsx`, `AssemblyWinningHistories/index.tsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Public PayloadCMS REST API` and `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._