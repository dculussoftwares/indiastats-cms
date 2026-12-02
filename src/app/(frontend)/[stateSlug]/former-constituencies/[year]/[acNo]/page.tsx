import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getStateBySlug } from '@/config/states'
import { getFormerSeat, INCOMPLETE_SEATS } from '@/lib/formerBoundary'
import { getCurrentSeatLink } from '@/lib/currentSeatLink'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { FormerSeatView } from '@/components/FormerSeat/FormerSeatView'

export const revalidate = 86400
export const dynamicParams = true

interface Props {
  params: Promise<{ stateSlug: string; year: string; acNo: string }>
}

function resolve(stateSlug: string, year: string, acNo: string) {
  const state = getStateBySlug(stateSlug)
  const y = Number(year)
  const no = Number(acNo)
  if (!state || !state.formerBoundaryYears?.includes(y) || !Number.isInteger(no) || no < 1) return null
  return { state, y, no }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stateSlug, year, acNo } = await params
  const found = resolve(stateSlug, year, acNo)
  const seat = found && (await getFormerSeat(found.state.code, found.y, found.no))
  if (!found || !seat) return { title: 'Not Found | IndiaStats.org', robots: { index: false, follow: false } }
  return {
    title: `${seat.name} ${year} Assembly Election Result (pre-2008 boundaries) | ${found.state.name}`,
    description: `${seat.name} constituency, ${found.state.name}, ${year}: the listed candidates and their votes, on the seat boundaries used before 2008.`,
  }
}

export default async function FormerSeatPage({ params }: Props) {
  const { stateSlug, year, acNo } = await params
  const found = resolve(stateSlug, year, acNo)
  if (!found) notFound()
  const { state, y, no } = found
  // the requested year is required; a failure loading another year only drops that year
  const settled = await Promise.allSettled(
    (state.formerBoundaryYears ?? []).map(async (yr) => ({ year: yr, seat: await getFormerSeat(state.code, yr, no) })),
  )
  const results = settled.flatMap((r, i) => {
    if (r.status === 'fulfilled') return [r.value]
    const yr = (state.formerBoundaryYears ?? [])[i]
    if (yr === y) throw r.reason
    console.error(`former seat ${state.code} ${yr} #${no}: could not load`, r.reason)
    return []
  })
  const years = results.flatMap((r) =>
    r.seat ? [{ year: r.year, seat: r.seat, incompleteNote: INCOMPLETE_SEATS[`${state.code}-${r.year}-${no}`] }] : [],
  )
  // the URL year must itself have data for this seat
  if (!years.some((r) => r.year === y)) notFound()
  const seatName = years.find((r) => r.year === y)!.seat.name
  // optional link: if the lookup fails the results still render without it
  const currentSeatLink = await getCurrentSeatLink(stateSlug, state.code, no).catch((err) => {
    console.error(`former seat ${state.code} #${no}: current seat link lookup failed`, err)
    return null
  })

  return (
    <>
      <div className="container pt-6">
        <Breadcrumbs
          items={[
            { name: state.name, url: `/${stateSlug}/dashboard` },
            { name: `${y} constituencies`, url: `/${stateSlug}/former-constituencies/${y}` },
            { name: seatName, url: `/${stateSlug}/former-constituencies/${y}/${no}` },
          ]}
        />
      </div>
      <FormerSeatView
        stateSlug={stateSlug}
        stateCode={state.code}
        stateName={state.name}
        acNo={no}
        selectedYear={y}
        years={years}
        currentSeatLink={currentSeatLink ?? undefined}
      />
    </>
  )
}
