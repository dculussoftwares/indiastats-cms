import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { DataCatalogJsonLd } from '@/components/seo/JsonLd'
import { getHomeData, type HomeData, type HomeState } from '@/lib/homeData'
import { getServerSideURL } from '@/utilities/getURL'

import { HomeTracker } from './HomeTracker'
import { SeatExplorer } from './SeatExplorer'

const baseUrl = getServerSideURL()
const title = 'Assembly Election Results: Tamil Nadu, UP, Punjab | IndiaStats'
const description =
  'Winners, margins and MLA history for every assembly constituency in Tamil Nadu, Uttar Pradesh and Punjab. Search your seat or explore the result maps. Free.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: baseUrl },
  openGraph: {
    title,
    description,
    type: 'website',
    url: baseUrl,
    images: [
      {
        url: `${baseUrl}/indiastats-logo-1024.png`,
        width: 1024,
        height: 1024,
        alt: 'IndiaStats.org',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${baseUrl}/indiastats-logo-1024.png`],
  },
}

const number = (n: number) => n.toLocaleString('en-IN')
const heading = 'border-l-4 border-[#BB1919] pl-4 text-3xl font-bold tracking-tight md:text-5xl'
const textLink =
  'inline-flex min-h-11 items-center gap-1.5 text-base font-semibold underline-offset-4 hover:underline'

function StateResult({ state }: { state: HomeState }) {
  const [first] = state.parties
  const shown = state.parties.slice(0, 5)
  // Only seats with a result are counted, so seats still missing one are not called "Others"
  const others = state.seats.length - shown.reduce((n, p) => n + p.seats, 0)
  const base = `/${state.slug}`
  const links = [
    { label: `${state.name} dashboard`, href: `${base}/dashboard`, track: 'dashboard' },
    ...(state.hasResultMap
      ? [{ label: 'Result map', href: `${base}/election-results`, track: 'election_results' }]
      : []),
    {
      label: `${state.year} analysis`,
      href: `${base}/election-analysis/${state.year}`,
      track: 'election_analysis',
    },
    { label: 'All constituencies', href: `${base}/assembly-map`, track: 'assembly_map' },
  ]
  if (state.seats.some((s) => s.reserved)) {
    links.push({
      label: 'Reserved seats',
      href: `${base}/reserved-constituencies`,
      track: 'reserved_constituencies',
    })
  }

  return (
    <article className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
      <div>
        <h3 className="text-2xl font-bold md:text-3xl">
          <Link href={`${base}/dashboard`} data-track={`state_${state.code.toLowerCase()}`}>
            {state.name}
          </Link>
        </h3>
        <p className="mt-2 text-base leading-relaxed">
          {first
            ? `${first.party} won ${first.seats} of ${state.totalSeats} seats in ${state.year}, ${
                first.seats >= state.majority ? 'past' : 'short of'
              } the ${state.majority} needed for a majority.`
            : `Results for ${state.year} are not available yet.`}{' '}
          Results go back to {state.historyStartYear} across {state.districtCount} districts.
        </p>
      </div>
      <div className="min-w-0">
        <div aria-hidden="true" className="relative flex h-14 gap-px bg-neutral-300 dark:bg-white/10">
          {shown.map((p) => (
            <div key={p.party} style={{ width: `${(p.seats / state.totalSeats) * 100}%`, backgroundColor: p.color }} />
          ))}
          <div
            className="absolute -bottom-2 -top-2 w-0.5 bg-neutral-950 dark:bg-white"
            style={{ left: `${(state.majority / state.totalSeats) * 100}%` }}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base">
          {shown.map((p) => (
            <li key={p.party} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-3 w-3" style={{ backgroundColor: p.color }} />
              {p.party} <strong className="tabular-nums">{p.seats}</strong>
            </li>
          ))}
          {others > 0 && (
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-3 w-3 bg-neutral-300 dark:bg-white/25" />
              Others <strong className="tabular-nums">{others}</strong>
            </li>
          )}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-x-7">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} data-track={`${l.track}_${state.code.toLowerCase()}`} className={textLink}>
                {l.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 text-[#BB1919] dark:text-[#ff6b6e]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

function faqs({ states, totalSeats }: HomeData) {
  return [
    {
      q: 'Which states does IndiaStats cover?',
      a: `${states.map((s) => `${s.name} (${s.totalSeats} seats)`).join(', ')}: ${totalSeats} assembly constituencies in all.`,
    },
    {
      q: 'How do I find the MLA elected from my constituency?',
      a: 'Type the constituency, district or candidate name in the search box at the top of this page. The constituency page lists the winner and candidates of past elections. By-elections after a general election may not be reflected.',
    },
    {
      q: 'How far back do the results go?',
      a: `${states.map((s) => `${s.name} from ${s.historyStartYear}`).join(', ')}.`,
    },
    {
      q: 'When are the next Uttar Pradesh and Punjab assembly elections?',
      a: 'Both assemblies are due for election in 2027. Until then this site shows the 2022 results as the latest.',
    },
    {
      q: 'Where does the data come from, and can I reuse it?',
      a: 'Results come from Election Commission of India publications. You can filter and export the data table to Excel, or read it through the public REST API.',
    },
  ]
}

export default async function HomePage() {
  const data = await getHomeData()
  const { states, totalSeats, totalDistricts, totalBooths } = data

  const tools = [
    {
      name: 'Election data table',
      text: 'Filter and sort constituency results, then export them to Excel.',
      href: '/election-data',
      track: 'election_data_table',
    },
    {
      name: 'Vote transfer by seat',
      text: 'See how votes moved between two elections, on constituency pages.',
      href: '/tamil-nadu/assembly/chennai/villivakkam',
      track: 'vote_transfer',
    },
    {
      name: 'Caste demographics',
      text: 'Caste census figures, currently for Tamil Nadu.',
      href: '/tamil-nadu/caste-demographics',
      track: 'caste_demographics',
    },
    {
      name: 'Methodology',
      text: 'What each figure means and where it comes from.',
      href: '/methodology',
      track: 'methodology',
    },
  ]

  return (
    <HomeTracker>
      <DataCatalogJsonLd totalBooths={totalBooths} />
      <div className="bg-white text-neutral-950 dark:bg-[#0b0d11] dark:text-[#f4f5f7] [&_:focus-visible]:outline [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-neutral-950 dark:[&_:focus-visible]:outline-white">
        <section id="hero">
          <div className="container py-10 md:py-16">
            <SeatExplorer states={states}>
              <h1 className="text-[2rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-[2.75rem] xl:text-[3.5rem]">
                Assembly election results, seat by seat
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-700 dark:text-neutral-200 md:text-xl">
                Winners, margins and MLA history for all {totalSeats} constituencies and{' '}
                {totalDistricts} districts of Tamil Nadu, Uttar Pradesh and Punjab. Free to use.
              </p>
            </SeatExplorer>
          </div>
        </section>

        <section id="states" className="bg-neutral-100 dark:bg-[#151922]">
          <div className="container py-20 md:py-28">
            <h2 className={heading}>Latest results by state</h2>
            <div className="mt-14 space-y-20">
              {states.map((state) => (
                <StateResult key={state.code} state={state} />
              ))}
            </div>
          </div>
        </section>

        <section id="closest">
          <div className="container py-20 md:py-28">
            <h2 className={heading}>The closest contests</h2>
            <p className="mt-5 max-w-2xl text-lg text-neutral-700 dark:text-neutral-200">
              The five smallest winning margins in each state at its latest assembly election.
            </p>
            <div className="mt-12 grid gap-14 lg:grid-cols-3 lg:gap-10">
              {states.map((state) => (
                <table key={state.code} className="w-full self-start text-left">
                  <caption className="pb-4 text-left text-2xl font-bold">
                    {state.name} {state.year}
                  </caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Constituency and winner</th>
                      <th scope="col">Margin in votes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...state.seats]
                      .sort((a, b) => a.margin - b.margin)
                      .slice(0, 5)
                      .map((seat) => (
                        <tr key={seat.href} className="odd:bg-neutral-100 dark:odd:bg-white/[0.07]">
                          <th scope="row" className="px-3 py-3 font-normal">
                            <Link
                              href={seat.href}
                              data-track={`closest_${state.code.toLowerCase()}`}
                              className="block text-lg font-semibold underline-offset-4 hover:underline"
                            >
                              {seat.name}
                            </Link>
                            <span className="text-base text-neutral-600 dark:text-neutral-300">
                              {seat.district} · {seat.winner}, {seat.party}
                            </span>
                          </th>
                          <td className="px-3 py-3 text-right text-2xl font-bold tabular-nums">
                            {number(seat.margin)}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              ))}
            </div>
          </div>
        </section>

        <section id="tools" className="bg-neutral-100 dark:bg-[#151922]">
          <div className="container grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <h2 className={`${heading} self-start`}>Go deeper into the data</h2>
            <ul className="space-y-2">
              {tools.map((tool) => (
                <li key={tool.href}>
                  <Link
                    href={tool.href}
                    data-track={tool.track}
                    className="group -mx-4 flex items-center justify-between gap-6 rounded-sm px-4 py-5 transition-colors hover:bg-white dark:hover:bg-white/10"
                  >
                    <span>
                      <span className="block text-2xl font-bold md:text-3xl">{tool.name}</span>
                      <span className="mt-1 block text-lg text-neutral-600 dark:text-neutral-300">{tool.text}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-7 w-7 shrink-0 text-[#BB1919] dark:text-[#ff6b6e] transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about">
          <div className="container grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <div className="self-start">
              <h2 className={heading}>About IndiaStats</h2>
              <p className="mt-6 text-lg leading-relaxed text-neutral-700 dark:text-neutral-200">
                IndiaStats.org is a free, open-source record of state assembly elections for voters,
                journalists, students and researchers. It is independent and not affiliated with the
                Election Commission of India.{' '}
                <Link href="/about" className="font-semibold underline underline-offset-4">
                  More about the project
                </Link>
              </p>
            </div>
            <dl className="space-y-9">
              {faqs(data).map(({ q, a }) => (
                <div key={q}>
                  <dt className="text-xl font-bold md:text-2xl">{q}</dt>
                  <dd className="mt-2 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </HomeTracker>
  )
}
