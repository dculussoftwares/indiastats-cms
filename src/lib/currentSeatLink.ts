import { getPayload } from 'payload'
import config from '@payload-config'
import { currentSeatForFormer, formerSeatFor } from '@/lib/formerSeatMap'

/** Link from an old (pre-2008) seat to the current seat of the same name. Same name only, not the same area. */
export async function getCurrentSeatLink(
  stateSlug: string,
  stateCode: string,
  formerSeatNo: number,
): Promise<{ href: string; name: string; reservationChanged?: boolean } | null> {
  const cur = currentSeatForFormer(stateCode, formerSeatNo)
  if (!cur) return null
  const payload = await getPayload({ config })
  const a = await payload.find({
    collection: 'assemblies',
    where: { and: [{ assemblyId: { equals: cur.assemblyId } }, { stateCode: { equals: stateCode } }] },
    limit: 1,
    depth: 0,
  })
  const doc = a.docs[0] as any
  if (!doc?.slug) return null
  let districtSlug: string = doc.districtId
  if (doc.districtId) {
    const d = await payload.find({
      collection: 'districts',
      where: { districtId: { equals: doc.districtId } },
      limit: 1,
      depth: 0,
    })
    if ((d.docs[0] as any)?.slug) districtSlug = (d.docs[0] as any).slug
  }
  if (!districtSlug) return null
  const link: { href: string; name: string; reservationChanged?: boolean } = {
    href: `/${stateSlug}/assembly/${districtSlug}/${doc.slug}`,
    name: cur.name,
  }
  if (formerSeatFor(stateCode, cur.assemblyId)?.reservationChanged) link.reservationChanged = true
  return link
}
