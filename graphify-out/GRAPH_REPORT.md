# Graph Report - indiastats-cms  (2026-11-30)

## Corpus Check
- Large corpus: 483 files · ~873,485 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 2276 nodes · 5721 edges · 114 communities (100 shown, 14 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 96 edges (avg confidence: 0.85)
- Token cost: 310,324 input · 0 output

## Community Hubs (Navigation)
- Analytics Event Tracking
- Election Analysis UI
- Assembly Detail Page
- Payload Generated Types
- Election Prediction Pages
- Runtime Package Dependencies
- Payload Config and Collections
- Dev Package Dependencies
- Vote Charts and Cards
- Posts and Search Pages
- X Card Social Preview
- Layout and Select Controls
- Election Results Map
- AdSense Import Workflow
- Command Palette and Theme
- Assembly OG Images
- Interactive Assembly Map
- Form Block Fields
- Election Analysis Map
- URL and Metadata Utilities
- Election Data Tables
- State Dashboard Routes
- CMS Seed Data
- Pagination and Dialog UI
- Rich Text and Links
- Multi-State Design Specs
- SEO JSON-LD
- UTM and Share Page
- Batch Blog Seeding
- Wikipedia Scraper Agents
- CMS Page Rendering
- Docker Build Workflow Steps
- District Page Charts
- Booths and Breadcrumbs
- State Config Registry
- TypeScript Config
- Legacy Deploy Workflow
- Posts Collection Hooks
- Rich Text Block Components
- Wiki Flow State Models
- Docker Compose Services
- Payload Plugins
- Wikitext Parsing
- Blog and Maintenance Scripts
- Package Scripts
- Pages Collection and Blocks
- Vote Transfer Chart
- ECI Live Results Scraper
- Media Components and Heroes
- Sitemaps and Home Page
- AdSense to OpenPanel Script
- X Post Test Script
- Collection Access Control
- Link Fields
- Multi-State Fix Docs
- shadcn Components Config
- UP Data Seeding
- Redirects and Document Cache
- State Sitemaps and Search API
- Project Guide Docs
- Wiki Flow Orchestration
- SEO Blog Expansion Plan
- OG State Route and ESLint
- Initial Blog Seeding
- Prediction Import Script
- Payload Admin Routes
- Wikidata Queries
- Schema Migration Job
- Deploy Workflow Steps
- AdSense OAuth Script
- UP Election History Seeding
- Analytics Event Docs
- Adding a New State Docs
- Hardcoded Data Removal Plan
- Deploy Job Permissions
- Predictions Import API
- Admin Dashboard Buttons
- Build and Push Job
- Admin Import Map
- UP Historical History Seeding
- District Page Server
- Admin Catch-all Pages
- Remotion Reel Video
- Vitest Test Setup
- DB Schema Push
- Wiki Extractor Plan
- Client Analytics SDKs
- Tailwind Config
- Payload REST Routes
- Post Hero and Authors
- SEO Audit 2026
- Deploy Environment Variables
- Authors Schema Fix
- Workflow Change Detection
- Workflow Triggers
- Database Baseline Migration
- Next.js Config and Redirects
- Prettier Config
- Election Data Table API
- Update Predictor API
- Caste Demographics Card
- ElectionPredictionMap Component
- fetch()
- engines
- dev.sh
- environment.d.ts
- postcss.config.js
- constituency-wiki-flow
- Hex Key Text File (6dee7159...)

## God Nodes (most connected - your core abstractions)
1. `react` - 145 edges
2. `payload` - 118 edges
3. `next` - 112 edges
4. `cn()` - 86 edges
5. `Card()` - 82 edges
6. `CardContent()` - 82 edges
7. `getPartyColor()` - 65 edges
8. `getServerSideURL()` - 60 edges
9. `lucide-react` - 49 edges
10. `CardHeader()` - 44 edges

## Surprising Connections (you probably didn't know these)
- `Collection to Wikipedia Source Mapping` --shares_data_with--> `PayloadCMS Collections`  [INFERRED]
  data-scraper/README.md → CLAUDE.md
- `election-results Route Uses stateConfig.electionYears` --semantically_similar_to--> `Config-driven Election Year Dropdown (state.electionYears)`  [INFERRED] [semantically similar]
  docs/superpowers/plans/2026-06-02-remove-hardcoded-data.md → BEFORE_AFTER_COMPARISON.md
- `Scraper Pipeline (fetch, parse, normalize, validate, seed)` --semantically_similar_to--> `CrewAI ConstituencyFlow Pipeline`  [INFERRED] [semantically similar]
  data-scraper/README.md → automation/constituency_wiki_flow/plan-constituencyWikiFlow.prompt.md
- `llms.txt 2026 Tamil Nadu Results Key Fact` --semantically_similar_to--> `2026 Tamil Nadu Result: TVK 108 Seats, Short of 118 Majority`  [INFERRED] [semantically similar]
  public/llms.txt → docs/superpowers/specs/2026-07-07-tn-up-seo-blog-posts-design.md
- `StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels)` --references--> `State Configuration System (StateConfig registry)`  [INFERRED]
  docs/superpowers/plans/2026-06-02-remove-hardcoded-data.md → CLAUDE.md

## Import Cycles
- 2-file cycle: `src/blocks/Banner/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/Banner/Component.tsx`
- 2-file cycle: `src/blocks/CallToAction/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/CallToAction/Component.tsx`
- 2-file cycle: `src/blocks/MediaBlock/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/MediaBlock/Component.tsx`

## Hyperedges (group relationships)
- **Multi-State stateCode Fix: Analysis, Fix, Verification** — multi_state_issues_analysis_doc, multi_state_fix_summary_doc, before_after_comparison_doc, verification_report_doc, up_data_availability_doc [INFERRED 0.95]
- **Election Prediction Import to Map Pipeline** — scripts_import_election_predictions, election_predictions_implementation_predictors_collection, election_predictions_implementation_election_predictions_collection, election_prediction_page_data_flow, election_prediction_page_electionpredictionmap [INFERRED 0.95]
- **New State Onboarding (config, assets, data sourcing)** — docs_adding_new_state_state_config_file, docs_adding_new_state_geojson_map, docs_adding_new_state_statecode_partitioning, data_scraper_readme_agent_pipeline, docs_superpowers_plans_2026_06_02_remove_hardcoded_data_single_source_of_truth [INFERRED 0.75]
- **Config-Driven Multi-State Rollout** — docs_superpowers_specs_2026_06_02_remove_hardcoded_data_design_stateconfig, docs_uttar_pradesh_data_requirements_up_state_config, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_browse_by_state, docs_superpowers_specs_2026_06_24_multi_state_home_dashboard_design_bloc_cards [INFERRED 0.85]
- **Blog Batch 2 Publishing Pipeline** — docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_lexical_helpers, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_seed_script, docs_superpowers_plans_2026_07_07_tn_up_seo_blog_posts_pexels_script [EXTRACTED 1.00]

## Communities (114 total, 14 thin omitted)

### Community 0 - "Analytics Event Tracking"
Cohesion: 0.05
Nodes (75): @openpanel/nextjs@1.5.4, @openpanel/nextjs, BUTTON_NAMES, ButtonName, CONTENT_TYPES, ContentType, ERROR_SEVERITY, ERROR_TYPES (+67 more)

### Community 1 - "Election Analysis UI"
Cohesion: 0.10
Nodes (63): AssemblyLink(), ClosestMarginByPartyCard(), ContestIntensityCard(), DepositGauge(), DistrictDominanceCard(), ElectionAnalysisClient(), ElectionAnalysisClientProps, fmtM() (+55 more)

### Community 2 - "Assembly Detail Page"
Cohesion: 0.08
Nodes (53): lucide-react, PAGE_NAMES, trackClicked(), trackViewed(), getPageContext(), setPageContext(), formatNumber(), HomePageClient() (+45 more)

### Community 3 - "Payload Generated Types"
Cohesion: 0.03
Nodes (65): Alliance, AlliancesSelect, ArchiveBlockSelect, AssembliesSelect, Assembly, Auth, AuthorsSelect, Booth (+57 more)

### Community 4 - "Election Prediction Pages"
Cohesion: 0.06
Nodes (54): GET(), GET(), revalidate, ElectionPredictionsListingPage(), generateMetadata(), Props, revalidate, PredictorRedirectPage() (+46 more)

### Community 5 - "Runtime Package Dependencies"
Cohesion: 0.04
Nodes (54): dependencies, chroma-js@3.2.0, class-variance-authority@^0.7.0, clsx@^2.1.1, cross-env@^7.0.3, graphql@^16.8.2, html-to-image@1.11.13, leaflet@1.9.4 (+46 more)

### Community 6 - "Payload Config and Collections"
Cohesion: 0.06
Nodes (20): payload, RouteParams, WinnerData, Alliances, Assemblies, Booths, CasteCensus, Districts (+12 more)

### Community 7 - "Dev Package Dependencies"
Cohesion: 0.05
Nodes (49): description, devDependencies, autoprefixer@^10.4.19, copyfiles@^2.4.1, eslint@^9.16.0, eslint-config-next@15.4.7, @eslint/eslintrc@^3.2.0, jsdom@26.1.0 (+41 more)

### Community 8 - "Vote Charts and Cards"
Cohesion: 0.08
Nodes (40): PastWinningHistories, VotesSharesChart, Booth, BoothPageClient(), BoothPageClientProps, AssemblyWinningHistories(), AssemblyWinningHistoriesProps, ElectionYear (+32 more)

### Community 9 - "Posts and Search Pages"
Cohesion: 0.09
Nodes (28): react, PageClient(), PageClient(), dynamic, Page(), Args, PageClient(), generateMetadata() (+20 more)

### Community 10 - "X Card Social Preview"
Cohesion: 0.21
Nodes (45): Analytics(), Badge(), BlocSection(), BoldClassic(), BreakingNews(), cardBase, CardData, CASTE_COLORS (+37 more)

### Community 11 - "Layout and Select Controls"
Cohesion: 0.08
Nodes (34): geist@^1.3.0, clsx, geist, metadata, RootLayout(), AdminBar(), collectionLabels, Title() (+26 more)

### Community 12 - "Election Results Map"
Cohesion: 0.09
Nodes (42): ElectionResultsPage(), generateMetadata(), Props, revalidate, DonutProgress(), ElectionResultsMap(), ElectionResultsMapProps, getFeatureAssemblyId() (+34 more)

### Community 13 - "AdSense Import Workflow"
Cohesion: 0.04
Nodes (44): concurrency, cancel-in-progress, group, description, required, type, ADSENSE_ACCOUNT, ADSENSE_IMPORT_START_DATE (+36 more)

### Community 14 - "Command Palette and Theme"
Cohesion: 0.09
Nodes (31): @microsoft/clarity@1.0.2, @microsoft/clarity, addRecentSearch(), categoryConfig, clearRecentSearches(), CommandPalette(), CommandPaletteProps, getRecentSearches() (+23 more)

### Community 15 - "Assembly OG Images"
Cohesion: 0.06
Nodes (33): generateRoutingMap(), stateCodeToSlug(), ElectionResult, GET(), _fontBold, _fontRegular, GET(), revalidate (+25 more)

### Community 16 - "Interactive Assembly Map"
Cohesion: 0.09
Nodes (32): react-leaflet@5.0.0, react-leaflet, AllianceSeat, AllianceSummary(), AllianceSummaryProps, AssemblyMap(), AssemblyMapProps, CASTE_COLORS (+24 more)

### Community 17 - "Form Block Fields"
Cohesion: 0.22
Nodes (20): @payloadcms/plugin-form-builder, react-hook-form, Checkbox(), Country(), countryOptions, Email(), Error(), Message() (+12 more)

### Community 18 - "Election Analysis Map"
Cohesion: 0.09
Nodes (25): GenderChart, MostWinningPartiesCard, ElectionResultsLoading(), StateLoading(), TamilNaduGeoJson, ElectionAnalysisMap, MapSkeleton(), acToId() (+17 more)

### Community 19 - "URL and Metadata Utilities"
Cohesion: 0.09
Nodes (21): baseUrl, metadata, baseUrl, metadata, GET(), getPostsSitemap, GET(), baseUrl (+13 more)

### Community 20 - "Election Data Tables"
Cohesion: 0.12
Nodes (25): ElectionDataPage(), metadata, Booth, BoothsPageClient(), BoothsPageClientProps, AssemblyElectionData, CandidateData, columnHelper (+17 more)

### Community 21 - "State Dashboard Routes"
Cohesion: 0.10
Nodes (27): BoothPage(), generateMetadata(), Props, AssemblyMapPage(), generateMetadata(), getCasteData(), getMapStats(), Props (+19 more)

### Community 22 - "CMS Seed Data"
Cohesion: 0.11
Nodes (20): maxDuration, POST(), contactForm, contact(), ContactArgs, home(), HomeArgs, image1 (+12 more)

### Community 23 - "Pagination and Dialog UI"
Cohesion: 0.15
Nodes (23): metadata, XCardLayout(), Pagination(), buttonVariants, CardDescription(), CardFooter(), Checkbox(), DialogContent (+15 more)

### Community 24 - "Rich Text and Links"
Cohesion: 0.13
Nodes (21): ArchiveBlock(), CallToActionBlock(), ContentBlock(), MediaBlock(), RelatedPosts(), RelatedPostsProps, blockComponents, CMSLink() (+13 more)

### Community 25 - "Multi-State Design Specs"
Cohesion: 0.08
Nodes (25): Phase 1 Correctness Bug Fixes (try/catch, MIME type, name split, year validation), formatNumber Shared Utility (Indian compact notation), getEnglishName Bilingual Name Utility, getServerSideURL Replaces Inline baseUrl, Phase 3 Performance (OG asset caching, Cache-Control, DB-level filtering), Codebase Cleanup Implementation Plan, Skeleton and SectionAccent UI Primitives, [stateSlug] error.tsx and loading.tsx Resilience (+17 more)

### Community 26 - "SEO JSON-LD"
Cohesion: 0.11
Nodes (24): AboutPage(), baseUrl, formatNumber(), getStats(), metadata, MethodologyPage(), AssemblyPage(), generateMetadata() (+16 more)

### Community 27 - "UTM and Share Page"
Cohesion: 0.13
Nodes (23): metadata, SharePage(), BASE_URL, CHANNEL_META, CopiedState, CopyButton(), DESTINATION_PAGES, Friend (+15 more)

### Community 28 - "Batch Blog Seeding"
Cohesion: 0.16
Nodes (19): BlogPostSeed, bulletList(), heading(), LexicalNode, listItem(), paragraph(), richText(), text() (+11 more)

### Community 29 - "Wikipedia Scraper Agents"
Cohesion: 0.14
Nodes (7): make_detail_agent(), make_list_agent(), fetch_one(), fetch_wikipedia_wikitext(), fetch_wikitext(), search_and_fetch_wikipedia(), search_wikipedia_title()

### Community 30 - "CMS Page Rendering"
Cohesion: 0.14
Nodes (20): Args, dynamic, generateMetadata(), Page(), queryPageBySlug, Args, PageClient(), dynamic (+12 more)

### Community 31 - "Docker Build Workflow Steps"
Cohesion: 0.09
Nodes (23): with, build-args, cache-from, cache-to, context, filters, ignore-versions, images (+15 more)

### Community 32 - "District Page Charts"
Cohesion: 0.10
Nodes (17): recharts, AllianceData, Assembly, CasteData, DistrictData, DistrictPageClientProps, ElectionData, KnownBusinesses (+9 more)

### Community 33 - "Booths and Breadcrumbs"
Cohesion: 0.12
Nodes (19): GET(), BoothsPage(), generateMetadata(), generateStaticParams(), Props, revalidate, ElectionAnalysisPage(), generateMetadata() (+11 more)

### Community 34 - "State Config Registry"
Cohesion: 0.14
Nodes (14): HomePageClientProps, baseUrl, metadata, StateLayout(), StateLayoutProps, StateContext, StateContextValue, StateProvider() (+6 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+14 more)

### Community 36 - "Legacy Deploy Workflow"
Cohesion: 0.09
Nodes (21): environment, name, runs-on, steps, GH_TOKEN, VERSION, version, jobs (+13 more)

### Community 37 - "Posts Collection Hooks"
Cohesion: 0.13
Nodes (14): @payloadcms/plugin-seo@3.68.4, @payloadcms/plugin-seo, authenticatedOrPublished(), Banner, Code, MediaBlock, populateAuthors(), revalidateDelete() (+6 more)

### Community 38 - "Rich Text Block Components"
Cohesion: 0.14
Nodes (15): BannerBlock(), Props, Code(), Props, CodeBlock(), CodeBlockProps, Props, CopyButton() (+7 more)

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
Cohesion: 0.16
Nodes (8): _clean(), extract_election_years_from_text(), extract_links(), extract_plain_text(), parse_constituency_infobox(), parse_constituency_list_table(), parse_infobox(), parse_wikitable_rows()

### Community 43 - "Blog and Maintenance Scripts"
Cohesion: 0.12
Nodes (11): migrations, dotenv@16.4.7, dotenv, AUTHOR, POST_SLUGS, downloadImage(), main(), mimeToExt() (+3 more)

### Community 44 - "Package Scripts"
Cohesion: 0.10
Nodes (20): scripts, build, dev, dev:next, dev:prod, eci:push, generate:importmap, generate:types (+12 more)

### Community 45 - "Pages Collection and Blocks"
Cohesion: 0.18
Nodes (11): @payloadcms/richtext-lexical, Archive, CallToAction, columnFields, Content, FormBlock, revalidateDelete(), revalidatePage() (+3 more)

### Community 46 - "Vote Transfer Chart"
Cohesion: 0.13
Nodes (14): VoteTransferChart, AlluvialNode, buildAlluvialNodes(), Candidate, ElectionYear, FALLBACK_COLORS, makeGetColor(), ribbonPath() (+6 more)

### Community 47 - "ECI Live Results Scraper"
Cohesion: 0.13
Nodes (11): playwright@1.56.1, playwright, Candidate, ConstResult, PARTY_NAME_MAP, require, yearArg, main() (+3 more)

### Community 48 - "Media Components and Heroes"
Cohesion: 0.23
Nodes (9): ImageMedia(), Media(), Props, VideoMedia(), cssVariables, image3, MediumImpactHero(), Media (+1 more)

### Community 49 - "Sitemaps and Home Page"
Cohesion: 0.19
Nodes (12): next-sitemap@^4.2.3, next-sitemap, baseUrl, getHomePageData, HomePage(), metadata, GET(), getPagesSitemap (+4 more)

### Community 50 - "AdSense to OpenPanel Script"
Cohesion: 0.17
Nodes (14): args, catchUp, dateArg, dates, env(), github(), importDay(), loadState() (+6 more)

### Community 51 - "X Post Test Script"
Cohesion: 0.12
Nodes (13): appClient, args, assemblyId, assemblyIdx, __dirname, DISTRICT_MAP, districtId, dryRun (+5 more)

### Community 52 - "Collection Access Control"
Cohesion: 0.20
Nodes (10): anyone(), authenticated(), isAuthenticated, Authors, Categories, dirname, filename, Media (+2 more)

### Community 53 - "Link Fields"
Cohesion: 0.24
Nodes (10): appearanceOptions, link(), LinkAppearances, LinkType, linkGroup(), LinkGroupType, Header, revalidateHeader() (+2 more)

### Community 54 - "Multi-State Fix Docs"
Cohesion: 0.15
Nodes (12): Multi-State Fix Before/After Comparison, Config-driven Election Year Dropdown (state.electionYears), election-results Route Uses stateConfig.electionYears, Multi-State Fix Summary, stateCode Parameter Fix in Client Components, AssemblyMap Component, Multi-State Issues Deep Dive Analysis, Uttar Pradesh Data Availability Report (+4 more)

### Community 55 - "shadcn Components Config"
Cohesion: 0.14
Nodes (13): aliases, components, utils, rsc, $schema, style, tailwind, baseColor (+5 more)

### Community 56 - "UP Data Seeding"
Cohesion: 0.20
Nodes (10): ALLIANCES, __dirname, DISTRICT_RENAME, DISTRICT_ZONE, getZoneId(), getZoneName(), main(), normalizeDistrictName() (+2 more)

### Community 57 - "Redirects and Document Cache"
Cohesion: 0.21
Nodes (7): next, Props, Collection, getCachedDocument(), getDocument(), getCachedRedirects(), getRedirects()

### Community 58 - "State Sitemaps and Search API"
Cohesion: 0.21
Nodes (10): GET(), GET(), SearchResult, SearchResults, GET(), getAssembliesSitemap, GET(), getDistrictsSitemap (+2 more)

### Community 59 - "Project Guide Docs"
Cohesion: 0.18
Nodes (10): AGENTS.md Agent Operating Notes, Verification Gotchas (no typecheck script, lint ignored in build, e2e port mismatch), Election Database Schema, CLAUDE.md Project Guide, Live Election Counting Workflow, PayloadCMS Collections, Slug Redirect Middleware, Supabase Data Migration (+2 more)

### Community 61 - "SEO Blog Expansion Plan"
Cohesion: 0.17
Nodes (11): Shared Lexical richText Helpers and BlogPostSeed, Pexels Hero Image Script, TN + UP SEO Blog Post Expansion Implementation Plan, seed-blog-posts-batch2 Seed Script, TN + UP SEO Blog Post Expansion Design, 2026 Tamil Nadu Result: TVK 108 Seats, Short of 118 Majority, ads.txt Google AdSense Seller Authorization, llms.txt IndiaStats.org Overview (+3 more)

### Community 62 - "OG State Route and ESLint"
Cohesion: 0.15
Nodes (9): compat, __dirname, eslintConfig, __filename, _fontBold, _fontRegular, GET(), revalidate (+1 more)

### Community 63 - "Initial Blog Seeding"
Cohesion: 0.21
Nodes (7): TARGET_SLUGS, bulletList(), heading(), LexicalNode, listItem(), posts, text()

### Community 64 - "Prediction Import Script"
Cohesion: 0.21
Nodes (10): Prediction Data Flow (lib and API route), Election Predictions Implementation, election-predictions Collection, predictors Collection, importSpec, main(), normalizeImagePath(), normalizeText() (+2 more)

### Community 65 - "Payload Admin Routes"
Cohesion: 0.17
Nodes (6): @payloadcms/next@3.68.4, @payloadcms/next, GET, OPTIONS, POST, Args

### Community 66 - "Wikidata Queries"
Cohesion: 0.25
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
Cohesion: 0.22
Nodes (8): args, CsvRow, __dirname, dryRun, main(), normalizeParty(), PARTY_MAP, readCsv()

### Community 71 - "Analytics Event Docs"
Cohesion: 0.22
Nodes (9): Analytics Events Reference, setPageContext, trackClicked (clicked event), trackImpression (impression event), trackViewed (viewed event), Analytics Event System (src/analytics), GA4 Double-firing Fix (GTM only), Analytics Standardization Implementation Complete (+1 more)

### Community 72 - "Adding a New State Docs"
Cohesion: 0.20
Nodes (6): AI-generated Descriptions via AWS Bedrock, Adding a New State Guide (copy), Adding a New State Guide, State Assembly GeoJSON Asset, State Config File Layer, useStateConfig Hook / StateProvider

### Community 73 - "Hardcoded Data Removal Plan"
Cohesion: 0.20
Nodes (9): Remove Hardcoded State/Party Data Plan, historyStartYear Replaces Hardcoded 1977 Filters, partyColors.ts Delegation to State Config, StateConfig Extension (historyStartYear, partyNameMap, hashtags, labels), XCardPreview Config-driven Refactor, X Daily Post Sequential Templates, 8-Template Sequential Cycling, /x-card/[assemblyId] Card Route (+1 more)

### Community 74 - "Deploy Job Permissions"
Cohesion: 0.20
Nodes (10): environment, if, name, needs, permissions, runs-on, deploy, permissions (+2 more)

### Community 75 - "Predictions Import API"
Cohesion: 0.33
Nodes (8): ImportRequestBody, maxDuration, POST(), importPredictions(), ImportPredictionsInput, normalizeImagePath(), normalizeText(), RawPredictionRecord

### Community 76 - "Admin Dashboard Buttons"
Cohesion: 0.31
Nodes (7): ImportPredictions(), ParsedFile, PredictorOption, BeforeDashboard(), SeedButton(), SuccessMessage(), ImportPredictionsResult

### Community 77 - "Build and Push Job"
Cohesion: 0.22
Nodes (9): if, name, needs, outputs, runs-on, build-and-push, image_digest, image_tag (+1 more)

### Community 78 - "Admin Import Map"
Cohesion: 0.36
Nodes (5): @payloadcms/ui@3.68.4, @payloadcms/ui, BeforeLogin(), RowLabel(), RowLabel()

### Community 79 - "UP Historical History Seeding"
Cohesion: 0.25
Nodes (7): args, __dirname, dryRun, ExtractedRow, loadYear(), main(), YEARS

### Community 80 - "District Page Server"
Cohesion: 0.31
Nodes (8): DistrictPage(), generateMetadata(), generateStaticParams(), _getDistrictData(), getDistrictData(), PageProps, revalidate, DistrictPageJsonLd()

### Community 81 - "Admin Catch-all Pages"
Cohesion: 0.22
Nodes (3): importMap, Args, Args

### Community 82 - "Remotion Reel Video"
Cohesion: 0.32
Nodes (5): remotion@4.0.394, remotion, sampleData, ReelCard(), ReelCardProps

### Community 83 - "Vitest Test Setup"
Cohesion: 0.25
Nodes (6): vite-tsconfig-paths@5.1.4, @vitejs/plugin-react@4.5.2, vitest@3.2.3, vite-tsconfig-paths, @vitejs/plugin-react, vitest

### Community 84 - "DB Schema Push"
Cohesion: 0.38
Nodes (5): terraform-deploy.yml Deploy Pipeline (AGENTS.md account), Deployment via GHCR and dculus-infra, fixMissingSerialSequences(), fixOrphanedLockRels(), pushSchema()

### Community 85 - "Wiki Extractor Plan"
Cohesion: 0.29
Nodes (7): CrewAI ConstituencyFlow Pipeline, Plan: CrewAI Wikipedia Constituency Extractor, Gemma 4 via Local Ollama, MediaWiki Wikitext Fetch and mwparserfromhell Parsing, Scraper Pipeline (fetch, parse, normalize, validate, seed), Data Scraper README (Wikipedia to State Data), Collection to Wikipedia Source Mapping

### Community 86 - "Client Analytics SDKs"
Cohesion: 0.29
Nodes (4): mixpanel-browser@2.73.0, posthog-js@1.367.0, mixpanel-browser, posthog-js

### Community 87 - "Tailwind Config"
Cohesion: 0.29
Nodes (5): tailwindcss-animate@^1.0.7, @tailwindcss/typography@^0.5.13, tailwindcss-animate, @tailwindcss/typography, config

### Community 88 - "Payload REST Routes"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 89 - "Post Hero and Authors"
Cohesion: 0.52
Nodes (4): PostHero(), Post, formatAuthors(), formatDateTime()

### Community 90 - "SEO Audit 2026"
Cohesion: 0.33
Nodes (6): GEO / AI Search Readiness, Thin Blog Content and Missing Authors (E-E-A-T), Core Web Vitals Performance Fixes, IndiaStats.org SEO Audit 2026, Server-rendered JSON-LD Structured Data, Sitemap Fixes (districtId mapping, lastmod)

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

### Community 98 - "Election Data Table API"
Cohesion: 0.40
Nodes (3): AssemblyElectionData, CandidateData, ElectionDataTableResponse

### Community 99 - "Update Predictor API"
Cohesion: 0.50
Nodes (4): maxDuration, normalizeImagePath(), POST(), UpdatePredictorBody

### Community 100 - "Caste Demographics Card"
Cohesion: 0.40
Nodes (4): CASTE_COLORS, CasteData, CasteDemographicsCard(), CasteDemographicsCardProps

### Community 101 - "ElectionPredictionMap Component"
Cohesion: 0.50
Nodes (3): Election Prediction Page, ElectionPredictionMap Component, Winner / Heat / Type Map Modes

### Community 103 - "engines"
Cohesion: 0.67
Nodes (3): engines, node, pnpm

## Ambiguous Edges - Review These
- `Public PayloadCMS REST API` → `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`  [AMBIGUOUS]
  public/robots.txt · relation: conceptually_related_to

## Knowledge Gaps
- **42 isolated node(s):** `constituency-wiki-flow`, `Verification Gotchas (no typecheck script, lint ignored in build, e2e port mismatch)`, `Slug Redirect Middleware`, `Live Election Counting Workflow`, `Supabase Data Migration` (+37 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 815 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Posts and Search Pages` to `Election Analysis UI`, `Assembly Detail Page`, `Election Prediction Pages`, `Runtime Package Dependencies`, `Dev Package Dependencies`, `Vote Charts and Cards`, `X Card Social Preview`, `Layout and Select Controls`, `Election Results Map`, `Command Palette and Theme`, `Assembly OG Images`, `Interactive Assembly Map`, `Form Block Fields`, `Election Analysis Map`, `URL and Metadata Utilities`, `Election Data Tables`, `State Dashboard Routes`, `Pagination and Dialog UI`, `Rich Text and Links`, `UTM and Share Page`, `CMS Page Rendering`, `District Page Charts`, `Booths and Breadcrumbs`, `State Config Registry`, `Rich Text Block Components`, `Vote Transfer Chart`, `Media Components and Heroes`, `Redirects and Document Cache`, `Payload Admin Routes`, `Admin Dashboard Buttons`, `Admin Import Map`, `Remotion Reel Video`, `Post Hero and Authors`, `Caste Demographics Card`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **What connects `constituency-wiki-flow`, `Verification Gotchas (no typecheck script, lint ignored in build, e2e port mismatch)`, `Slug Redirect Middleware` to the rest of the system?**
  _42 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Analytics Event Tracking` be split into smaller, more focused modules?**
  _Cohesion score 0.05095839177185601 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Redirects and Document Cache` to `Election Analysis UI`, `Assembly Detail Page`, `Election Prediction Pages`, `Runtime Package Dependencies`, `Payload Config and Collections`, `Dev Package Dependencies`, `Vote Charts and Cards`, `Posts and Search Pages`, `Layout and Select Controls`, `Election Results Map`, `Assembly OG Images`, `Interactive Assembly Map`, `Election Analysis Map`, `URL and Metadata Utilities`, `Election Data Tables`, `State Dashboard Routes`, `CMS Seed Data`, `Pagination and Dialog UI`, `Rich Text and Links`, `SEO JSON-LD`, `UTM and Share Page`, `CMS Page Rendering`, `District Page Charts`, `Booths and Breadcrumbs`, `State Config Registry`, `Posts Collection Hooks`, `Rich Text Block Components`, `Payload Plugins`, `Pages Collection and Blocks`, `Media Components and Heroes`, `Sitemaps and Home Page`, `Link Fields`, `State Sitemaps and Search API`, `OG State Route and ESLint`, `Predictions Import API`, `District Page Server`, `Admin Catch-all Pages`, `Election Data Table API`, `Update Predictor API`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Should `Election Analysis UI` be split into smaller, more focused modules?**
  _Cohesion score 0.1008991008991009 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `Payload Config and Collections` to `Election Analysis UI`, `Election Prediction Pages`, `Runtime Package Dependencies`, `Dev Package Dependencies`, `Posts and Search Pages`, `Layout and Select Controls`, `Election Results Map`, `Assembly OG Images`, `URL and Metadata Utilities`, `State Dashboard Routes`, `CMS Seed Data`, `Rich Text and Links`, `SEO JSON-LD`, `Batch Blog Seeding`, `CMS Page Rendering`, `Booths and Breadcrumbs`, `Posts Collection Hooks`, `Payload Plugins`, `Blog and Maintenance Scripts`, `Pages Collection and Blocks`, `Sitemaps and Home Page`, `Collection Access Control`, `Link Fields`, `UP Data Seeding`, `Redirects and Document Cache`, `State Sitemaps and Search API`, `OG State Route and ESLint`, `Initial Blog Seeding`, `Prediction Import Script`, `Payload Admin Routes`, `UP Election History Seeding`, `Predictions Import API`, `UP Historical History Seeding`, `District Page Server`, `Vitest Test Setup`, `DB Schema Push`, `Election Data Table API`, `Update Predictor API`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Public PayloadCMS REST API` and `robots.txt Crawler Policy (disallows /admin and /api, AI crawler opt-ins)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._