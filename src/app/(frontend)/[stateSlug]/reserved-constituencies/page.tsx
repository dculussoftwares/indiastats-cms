import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { getStateBySlug } from '@/config/states'
import { getHomeData, type HomeSeat } from '@/lib/homeData'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

export const revalidate = 86400

type Props = { params: Promise<{ stateSlug: string }> }

async function load(stateSlug: string) {
  const config = getStateBySlug(stateSlug)
  if (!config?.reservedSeatsPage) return null
  const state = (await getHomeData()).states.find((s) => s.slug === config.slug)
  if (!state) return null
  const reserved = state.seats.filter((s) => s.reserved)
  if (!reserved.length) return null
  const sc = reserved.filter((s) => s.reserved === 'SC').length
  return { state, reserved, sc, st: reserved.length - sc }
}

const seatCounts = (sc: number, st: number) => (st ? `${sc} SC and ${st} ST` : `${sc} SC`)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stateSlug } = await params
  const data = await load(stateSlug)
  if (!data) return {}
  const { state, reserved, sc, st } = data
  const title = `Reserved Constituencies in ${state.name}: List of ${reserved.length} Seats`
  const description = `All ${seatCounts(sc, st)} reserved assembly constituencies in ${state.name}, by district, with each ${state.year} winner, party and margin.`
  const url = `${getServerSideURL()}/${state.slug}/reserved-constituencies`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description, url }),
    twitter: { card: 'summary_large_image', title, description },
  }
}

function partyCounts(seats: HomeSeat[]) {
  const counts = new Map<string, number>()
  for (const s of seats) counts.set(s.party, (counts.get(s.party) ?? 0) + 1)
  return counts
}

const percent = (n: number, of: number) => `${Math.round((n / of) * 100)}%`
const votes = (n: number) => n.toLocaleString('en-IN')
const heading = 'mb-4 border-l-4 border-red-600 pl-3 text-2xl font-bold'

export default async function ReservedConstituenciesPage({ params }: Props) {
  const { stateSlug } = await params
  const data = await load(stateSlug)
  if (!data) notFound()
  const { state, reserved, sc, st } = data

  const general = state.seats.filter((s) => !s.reserved)
  const inReserved = [...partyCounts(reserved)].sort((a, b) => b[1] - a[1])
  const inGeneral = partyCounts(general)
  const [topParty, topSeats] = inReserved[0]
  const byMargin = [...reserved].sort((a, b) => a.margin - b.margin)
  const closest = byMargin[0]
  const widest = byMargin[byMargin.length - 1]
  const rows = [...reserved].sort(
    (a, b) => a.district.localeCompare(b.district) || a.no - b.no,
  )
  const seatLink = (s: HomeSeat) => (
    <Link href={s.href} className="font-semibold underline underline-offset-4">
      {s.name}
    </Link>
  )

  return (
    <main className="container py-8 md:py-12">
      <Breadcrumbs
        items={[
          { name: state.name, url: `/${state.slug}/dashboard` },
          { name: 'Reserved constituencies', url: `/${state.slug}/reserved-constituencies` },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        Reserved constituencies in {state.name}
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed">
        {state.name} has {reserved.length} reserved seats out of {state.totalSeats} in its assembly:{' '}
        {sc} for Scheduled Castes
        {st ? ` and ${st} for Scheduled Tribes` : ', and none for Scheduled Tribes'}. In a reserved
        seat only candidates from that community can stand, and every registered voter in the
        constituency votes.
      </p>

      <section className="mt-12">
        <h2 className={heading}>Who won the reserved seats in {state.year}</h2>
        <p className="max-w-3xl leading-relaxed">
          {topParty} won {topSeats} of the {reserved.length} reserved seats (
          {percent(topSeats, reserved.length)}), against {inGeneral.get(topParty) ?? 0} of the{' '}
          {general.length} general seats ({percent(inGeneral.get(topParty) ?? 0, general.length)}).
          The narrowest reserved-seat win was in {seatLink(closest)}, by {votes(closest.margin)}{' '}
          votes, and the widest in {seatLink(widest)}, by {votes(widest.margin)}.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full max-w-2xl text-left">
            <thead className="border-b-2 border-border text-sm">
              <tr>
                <th scope="col" className="py-2 pr-4">Party</th>
                <th scope="col" className="py-2 pr-4 text-right">Reserved seats</th>
                <th scope="col" className="py-2 text-right">General seats</th>
              </tr>
            </thead>
            <tbody>
              {inReserved.map(([party, count]) => (
                <tr key={party} className="border-b border-border">
                  <th scope="row" className="py-2 pr-4 font-medium">{party}</th>
                  <td className="py-2 pr-4 text-right tabular-nums">{count}</td>
                  <td className="py-2 text-right tabular-nums">{inGeneral.get(party) ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className={heading}>List of reserved seats by district</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left">
            <thead className="border-b-2 border-border text-sm">
              <tr>
                {['District', 'Constituency', 'Reserved for', `${state.year} winner`, 'Party'].map(
                  (h) => (
                    <th key={h} scope="col" className="py-2 pr-4">{h}</th>
                  ),
                )}
                <th scope="col" className="py-2 text-right">Margin</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.href} className="border-b border-border">
                  <td className="py-2 pr-4">{s.district}</td>
                  <th scope="row" className="py-2 pr-4 font-normal">{seatLink(s)}</th>
                  <td className="py-2 pr-4">{s.reserved}</td>
                  <td className="py-2 pr-4">{s.winner}</td>
                  <td className="py-2 pr-4">{s.party}</td>
                  <td className="py-2 text-right tabular-nums">{votes(s.margin)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Winners are from the {state.year} general election; later by-elections are not reflected.
          Source: Election Commission of India.
        </p>
      </section>
    </main>
  )
}
