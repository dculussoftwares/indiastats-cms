import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getEnglishName } from '@/utilities/bilingualName'
import { parseVoters, type AssemblyVoters } from '@/utilities/assemblyVoters'

export interface BoothRow {
  id: string
  boothId: string
  /** Display number: the boothId without the assemblyId prefix (e.g. "ac001183" -> "183"). */
  boothNo: string
  wardAddress: string
  streetName: string
  pdfLink: string
}

export interface BoothsAssembly {
  assemblyId: string
  /** Stored slug; canonical URLs use it even when the request used the legacy id. */
  slug: string
  name: string
  districtName: string
  voters: AssemblyVoters
  noOfBooths: number
}

/** English part of a bilingual "Tamil / English" name. */
export const cleanName = (name: string | null | undefined): string => getEnglishName(name)

export const formatCount = (n: number): string => n.toLocaleString('en-IN')

export function boothNumber(boothId: string, assemblyId: string): string {
  // boothId = "ac" + 3-digit seat + booth no. (e.g. "ac001183"); assemblyId is "ac001" (TN) or "up-ac001" (UP).
  // PB boothIds carry the whole assemblyId ("pb-ac001001"), so try that before the bare seat code.
  const seat = assemblyId.match(/ac\d+$/i)?.[0]
  for (const prefix of [assemblyId, seat]) {
    if (prefix && boothId.toLowerCase().startsWith(prefix.toLowerCase()) && boothId.length > prefix.length) {
      return boothId.slice(prefix.length).replace(/^0+(?=\d)/, '')
    }
  }
  return boothId
}

/** Assembly by slug (or legacy id) within a state. Deduped per request. */
export const getBoothsAssembly = cache(
  async (stateCode: string, assemblySlug: string): Promise<BoothsAssembly | null> => {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'assemblies',
      where: {
        and: [
          { or: [{ slug: { equals: assemblySlug } }, { assemblyId: { equals: assemblySlug } }] },
          { stateCode: { equals: stateCode } },
        ],
      },
      limit: 1,
      depth: 0,
      select: { assemblyId: true, slug: true, name: true, districtName: true, voters: true, noOfBooths: true },
    })
    const doc = res.docs[0]
    if (!doc) return null
    return {
      assemblyId: doc.assemblyId,
      slug: doc.slug || assemblySlug,
      name: doc.name || 'Assembly',
      districtName: doc.districtName || '',
      voters: parseVoters(doc.voters),
      noOfBooths: Number(doc.noOfBooths) || 0,
    }
  },
)

/** District display name by slug within a state. Deduped per request. */
export const getBoothsDistrictName = cache(
  async (stateCode: string, districtSlug: string): Promise<string | null> => {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'districts',
      where: { and: [{ slug: { equals: districtSlug } }, { stateCode: { equals: stateCode } }] },
      limit: 1,
      depth: 0,
      select: { districtName: true },
    })
    return res.docs[0]?.districtName || null
  },
)

/** All booths of an assembly, sorted by booth number. Deduped per request. */
export const getAssemblyBooths = cache(
  async (stateCode: string, assemblyId: string): Promise<BoothRow[]> => {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'booths',
      where: { and: [{ stateCode: { equals: stateCode } }, { assemblyId: { equals: assemblyId } }] },
      limit: 2000,
      pagination: false,
      depth: 0,
      select: { boothId: true, wardAddress: true, streetName: true, pdfLink: true },
    })
    return res.docs
      .map((doc) => ({
        id: String(doc.id),
        boothId: doc.boothId,
        boothNo: boothNumber(doc.boothId, assemblyId),
        wardAddress: (doc.wardAddress || '').trim(),
        streetName: (doc.streetName || '').trim(),
        pdfLink: doc.pdfLink || '',
      }))
      .sort((a, b) => a.boothId.localeCompare(b.boothId, 'en', { numeric: true }))
  },
)

/** One booth of an assembly. Deduped per request. */
export const getAssemblyBooth = cache(
  async (stateCode: string, assemblyId: string, boothId: string): Promise<BoothRow | null> => {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'booths',
      where: {
        and: [
          { stateCode: { equals: stateCode } },
          { assemblyId: { equals: assemblyId } },
          { boothId: { equals: boothId } },
        ],
      },
      limit: 1,
      depth: 0,
      select: { boothId: true, wardAddress: true, streetName: true, pdfLink: true },
    })
    const doc = res.docs[0]
    if (!doc) return null
    return {
      id: String(doc.id),
      boothId: doc.boothId,
      boothNo: boothNumber(doc.boothId, assemblyId),
      wardAddress: (doc.wardAddress || '').trim(),
      streetName: (doc.streetName || '').trim(),
      pdfLink: doc.pdfLink || '',
    }
  },
)

/** "326,817 registered voters (178,275 male, 148,493 female, 49 third gender)", or '' if no data. */
export function votersPhrase(v: AssemblyVoters): string {
  if (!v.total) return ''
  const parts: string[] = []
  if (v.male) parts.push(`${formatCount(v.male)} male`)
  if (v.female) parts.push(`${formatCount(v.female)} female`)
  if (v.trans) parts.push(`${formatCount(v.trans)} third gender`)
  return `${formatCount(v.total)} registered voters${parts.length ? ` (${parts.join(', ')})` : ''}`
}
