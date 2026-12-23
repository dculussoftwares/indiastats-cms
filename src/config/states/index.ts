/**
 * State Registry
 * Central registry for all state configurations
 */

import { StateConfig } from './types'
import { tamilNaduConfig } from './tamil-nadu'
import { uttarPradeshConfig } from './uttar-pradesh'
import { punjabConfig } from './punjab'

// Registry of all state configurations
const stateRegistry: Map<string, StateConfig> = new Map()

// Register Tamil Nadu
stateRegistry.set('TN', tamilNaduConfig)
stateRegistry.set('tamil-nadu', tamilNaduConfig)

// Register Uttar Pradesh
stateRegistry.set('UP', uttarPradeshConfig)
stateRegistry.set('uttar-pradesh', uttarPradeshConfig)

// Register Punjab
stateRegistry.set('PB', punjabConfig)
stateRegistry.set('punjab', punjabConfig)

/**
 * Get state config by state code (e.g., "TN")
 */
export function getStateByCode(code: string): StateConfig | undefined {
    return stateRegistry.get(code.toUpperCase())
}

/**
 * Get state config by URL slug (e.g., "tamil-nadu")
 */
export function getStateBySlug(slug: string): StateConfig | undefined {
    return stateRegistry.get(slug.toLowerCase())
}

/**
 * Get all registered state configs
 */
export function getAllStates(): StateConfig[] {
    // Get unique states (avoid duplicates from code/slug mapping)
    const seen = new Set<string>()
    const states: StateConfig[] = []

    stateRegistry.forEach((config) => {
        if (!seen.has(config.code)) {
            seen.add(config.code)
            states.push(config)
        }
    })

    return states
}

/**
 * Get leader image for a party in a specific state
 */
export function getLeaderImage(stateCode: string, partyCode: string): string | null {
    const config = getStateByCode(stateCode)
    return config?.leaderImages[partyCode] || null
}

/**
 * Derive a URL slug from a state code. Falls back to lowercased code.
 */
export function stateCodeToSlug(code: string): string {
    return getStateByCode(code)?.slug ?? code.toLowerCase()
}

/**
 * Get bloc configuration for a state
 */
export function getBlocs(stateCode: string) {
    const config = getStateByCode(stateCode)
    return config?.blocs || []
}

// Export types
export * from './types'
export { tamilNaduConfig, uttarPradeshConfig, punjabConfig }
