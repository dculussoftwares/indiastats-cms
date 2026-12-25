const RELOAD_KEY = 'stale_chunk_reload_at'
const RELOAD_GAP_MS = 60_000

/** Errors seen when a tab's scripts no longer match the deployed build. */
const STALE_CHUNK = /ChunkLoadError|Loading (CSS )?chunk .+ failed|reading 'call'\)/i

/**
 * Reloads the page once to fetch the current scripts. Returns true if it reloaded.
 * The time guard stops a reload loop when the error is not caused by a new build.
 */
export function reloadIfStaleChunk(error: Error): boolean {
  if (!STALE_CHUNK.test(`${error?.name}: ${error?.message}`)) return false
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY))
    if (Date.now() - last < RELOAD_GAP_MS) return false
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
  } catch {
    return false // no storage: cannot guard against a loop
  }
  window.location.reload()
  return true
}
