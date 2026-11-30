export interface AssemblyVoters {
  male: number
  female: number
  trans: number
  total: number
  isReservedAc: boolean
}

/** Normalises the untyped `voters` JSON field stored on Assemblies. */
export function parseVoters(value: unknown): AssemblyVoters {
  const v =
    value && typeof value === 'object' && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {}

  return {
    male: Number(v.male) || 0,
    female: Number(v.female) || 0,
    trans: Number(v.trans) || 0,
    total: Number(v.total) || 0,
    isReservedAc: Boolean(v.isReservedAc),
  }
}
