import seatMap from '@/data/up-former-seat-map.json'

export type FormerSeatMatch = 'exact' | 'spelling'
export interface FormerSeatLink {
  formerSeatNo: number
  formerName: string
  match: FormerSeatMatch
  reservationChanged?: boolean
  formerReservation?: string
  currentReservation?: string
}

interface MapEntry {
  currentAssemblyId: string
  currentName: string
  formerSeatNo: number
  formerName: string
  match: string
  reservationChanged?: boolean
  formerReservation?: string
  currentReservation?: string
}

const entries = seatMap.matches as MapEntry[]
const byCurrent = new Map(entries.map((m) => [m.currentAssemblyId, m]))
const byFormer = new Map(entries.map((m) => [m.formerSeatNo, m]))
const newSeats = new Set<string>(seatMap.newSeats)

/** Earlier (pre-2008) seat with the same name, or null. Not the same area. */
export function formerSeatFor(stateCode: string, currentAssemblyId: string): FormerSeatLink | null {
  if (stateCode !== seatMap.stateCode) return null
  const m = byCurrent.get(currentAssemblyId)
  if (!m) return null
  const link: FormerSeatLink = { formerSeatNo: m.formerSeatNo, formerName: m.formerName, match: m.match as FormerSeatMatch }
  if (m.reservationChanged) {
    link.reservationChanged = true
    link.formerReservation = m.formerReservation
    link.currentReservation = m.currentReservation
  }
  return link
}

export function isNewSinceDelimitation(stateCode: string, currentAssemblyId: string): boolean {
  return stateCode === seatMap.stateCode && newSeats.has(currentAssemblyId)
}

export function currentSeatForFormer(
  stateCode: string,
  formerSeatNo: number,
): { assemblyId: string; name: string } | null {
  if (stateCode !== seatMap.stateCode) return null
  const m = byFormer.get(formerSeatNo)
  return m ? { assemblyId: m.currentAssemblyId, name: m.currentName } : null
}
