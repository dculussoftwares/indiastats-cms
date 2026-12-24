/**
 * State Configuration Types
 * Defines the structure for state-specific political configuration
 */

export interface PartyConfig {
    code: string
    name: string
    color: string
    leaderImage?: string
}

export interface BlocConfig {
    name: string
    parties: string[]  // Party codes
    leaderImage: string
    color: string
}

export interface StateConfig {
    code: string           // "TN", "KA", etc.
    slug: string           // "tamil-nadu", "karnataka"
    name: string           // "Tamil Nadu", "Karnataka"
    assemblyCount: number  // total assembly seats (e.g. 234 for TN)
    districtCount: number  // total districts (e.g. 38 for TN)

    // Political configuration
    majorParties: string[]
    blocs: BlocConfig[]

    // Visual configuration
    partyColors: Record<string, string>
    leaderImages: Record<string, string>

    // Map configuration
    mapGeoJson: string
    mapCenter: [number, number]
    mapZoom: number

    // Election configuration
    electionYears: number[]

    // Years of the two elector counts on assembly records (voters / lastElectionVoters)
    voterComparisonYears: { current: number; previous: number }

    // Election years whose results use seat boundaries from before the current map (stored as
    // `<state>-<year>-acNNN`); they are browsed on their own pages, not on current assembly pages
    formerBoundaryYears?: number[]

    // Set to publish /<state>/reserved-constituencies. Assembly records only flag a seat as
    // reserved, so the Scheduled Tribe seat numbers are listed here; the rest are SC seats.
    reservedSeatsPage?: { stSeats: number[] }

    // History configuration - replaces >= 1977 hardcoded filter
    historyStartYear: number

    // Party name mapping - replaces PARTY_NAME_MAP in src/lib/partyColors.ts
    partyNameMap: Record<string, string>

    // Default hashtags - replaces hardcoded hashtag string in TwitterCardModal
    defaultHashtags: string[]

    // Booth and voter labels - replaces hardcoded UI text
    boothCountLabel: string
    voterCountLabel: string
}
