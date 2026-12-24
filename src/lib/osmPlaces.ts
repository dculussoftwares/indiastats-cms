/**
 * Seats whose "Economy & Local Information" lists include OpenStreetMap places, which need the
 * ODbL credit. Update this when known_businesses is loaded from a new source.
 */
const UP_OSM_SEATS = new Set([
  207, 209, 212, 214, 216, 217, 218, 219, 223, 228, 231, 232, 236, 246, 247, 250, 256, 259, 260,
  262, 264, 266, 270, 272, 277, 279, 282, 284, 288, 289, 290, 295, 296, 297, 301, 303, 306, 310,
  311, 312, 317, 319, 331, 333, 343, 344, 345, 349, 352, 353, 355, 358, 360, 362, 373, 376, 377,
  378, 379, 381, 382, 385, 387, 388, 391, 394, 395, 397, 399, 400, 403,
])

// Punjab seats use OpenStreetMap except these, which are from Wikipedia only.
const PB_WITHOUT_OSM = new Set([1, 6, 8, 9, 53])

export function hasOsmPlaces(assemblyId: string, places: object): boolean {
  const match = /^(up|pb)-ac(\d+)$/.exec(assemblyId)
  if (!match) return false
  const seat = Number(match[2])
  if (match[1] === 'up' ? !UP_OSM_SEATS.has(seat) : PB_WITHOUT_OSM.has(seat)) return false
  // Nothing to credit while the seat's lists are empty
  return Object.values(places).some((value) => Array.isArray(value) && value.length > 0)
}
