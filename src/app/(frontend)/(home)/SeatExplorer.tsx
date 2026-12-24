'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, Search } from 'lucide-react'
import * as React from 'react'

import { getPageContext, trackClicked } from '@/analytics'
import type { HomeSeat, HomeState } from '@/lib/homeData'

interface MapShapes {
  width: number
  height: number
  paths: Record<string, string>
}

const MAX_MATCHES = 6

function track(linkName: string, linkLocation: string) {
  trackClicked({
    name: 'link',
    page_name: getPageContext().page_name || 'Homepage',
    link_name: linkName,
    link_location: linkLocation,
  })
}

/** Search box and seat map for all states. The page title and intro are passed in as children. */
export function SeatExplorer({
  states,
  children,
}: {
  states: HomeState[]
  children: React.ReactNode
}) {
  const router = useRouter()
  const [slug, setSlug] = React.useState(states[0].slug)
  const [shapes, setShapes] = React.useState<Record<string, MapShapes>>({})
  const [failed, setFailed] = React.useState(false)
  const [party, setParty] = React.useState<string | null>(null)
  const [selected, setSelected] = React.useState<number | null>(null)
  const [query, setQuery] = React.useState('')
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState(0)
  const pointer = React.useRef('mouse')

  const state = states.find((s) => s.slug === slug) ?? states[0]
  const map = shapes[state.slug]
  const byNo = React.useMemo(() => new Map(state.seats.map((s) => [s.no, s])), [state])
  const colors = React.useMemo(
    () => new Map(state.parties.map((p) => [p.party, p.color])),
    [state],
  )
  const seat = selected ? byNo.get(selected) : undefined

  React.useEffect(() => {
    if (map) return
    setFailed(false)
    fetch(`/maps/${state.slug}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.statusText))))
      .then((data: MapShapes) => setShapes((prev) => ({ ...prev, [state.slug]: data })))
      .catch(() => setFailed(true))
  }, [map, state.slug])

  const matches = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const found: { state: HomeState; seat: HomeSeat; rank: number }[] = []
    for (const s of states) {
      for (const item of s.seats) {
        const name = item.name.toLowerCase()
        const rank = name.startsWith(q)
          ? 0
          : name.includes(q)
            ? 1
            : item.district.toLowerCase().startsWith(q)
              ? 2
              : item.winner.toLowerCase().includes(q)
                ? 3
                : -1
        if (rank >= 0) found.push({ state: s, seat: item, rank })
      }
    }
    return found.sort((a, b) => a.rank - b.rank).slice(0, MAX_MATCHES)
  }, [query, states])

  function show(match: { state: HomeState; seat: HomeSeat }) {
    setSlug(match.state.slug)
    setSelected(match.seat.no)
    setParty(null)
  }

  function highlight(index: number) {
    setActive(index)
    if (matches[index]) show(matches[index])
  }

  function go(match: (typeof matches)[number]) {
    track('home_search_result', 'hero_search')
    router.push(match.seat.href)
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!matches.length) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setOpen(true)
      highlight((active + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      go(matches[active])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  function chooseState(next: string) {
    setSlug(next)
    setSelected(null)
    setParty(null)
    track(`home_map_${next}`, 'hero_map_tabs')
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div className="flex flex-col">
        {children}

        <div className="relative mt-10">
          <label htmlFor="seat-search" className="mb-2 block text-base font-semibold">
            Find your constituency
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500"
            />
            <input
              id="seat-search"
              type="text"
              role="combobox"
              aria-expanded={open && matches.length > 0}
              aria-controls="seat-search-list"
              aria-activedescendant={open && matches.length ? `seat-option-${active}` : undefined}
              autoComplete="off"
              placeholder="Seat, district or MLA"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActive(0)
                setOpen(true)
              }}
              onFocus={() => setOpen(true)}
              onBlur={() => setOpen(false)}
              onKeyDown={onKeyDown}
              className="h-14 w-full rounded-sm bg-neutral-100 pl-12 dark:bg-white pr-4 text-lg text-neutral-950 placeholder:text-neutral-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e5383b]"
            />
          </div>
          <ul
            id="seat-search-list"
            role="listbox"
            aria-label="Matching constituencies"
            hidden={!open || !query.trim()}
            className="absolute z-20 mt-1 w-full overflow-hidden rounded-sm bg-white text-neutral-950 shadow-2xl"
          >
            {matches.map((m, i) => (
              <li
                key={m.seat.href}
                id={`seat-option-${i}`}
                role="option"
                aria-selected={i === active}
                // preventDefault keeps focus in the input so the list stays open for the click
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => highlight(i)}
                onClick={() => go(m)}
                className={`flex cursor-pointer items-baseline justify-between gap-3 px-4 py-3 ${
                  i === active ? 'bg-neutral-200' : ''
                }`}
              >
                <span className="font-semibold">{m.seat.name}</span>
                <span className="text-sm text-neutral-600">
                  {m.seat.district}, {m.state.name}
                </span>
              </li>
            ))}
            {!matches.length && (
              <li className="px-4 py-3 text-neutral-600">
                No seat, district or winner matches “{query.trim()}”.
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="min-w-0">
        <div role="group" aria-label="State shown on the map" className="flex flex-wrap gap-2">
          {states.map((s) => (
            <button
              key={s.slug}
              type="button"
              aria-pressed={s.slug === state.slug}
              onClick={() => chooseState(s.slug)}
              className="min-h-11 rounded-sm bg-neutral-100 px-3 text-sm font-semibold transition-[background-color,transform] hover:bg-neutral-200 active:scale-[0.97] aria-pressed:bg-[#BB1919] aria-pressed:text-white sm:px-4 sm:text-base dark:bg-white/10 dark:hover:bg-white/20 dark:aria-pressed:bg-[#BB1919]"
            >
              {s.name}
            </button>
          ))}
        </div>

        <div
          className="relative mt-4 h-[340px] sm:h-[460px] lg:h-[520px]"
          onPointerLeave={() => pointer.current === 'mouse' && setSelected(null)}
        >
          {map ? (
            <svg
              key={state.slug}
              viewBox={`-4 -4 ${map.width + 8} ${map.height + 8}`}
              role="img"
              aria-label={`${state.name} ${state.year} assembly results map, coloured by winning party. Use the search box to open a constituency.`}
              className="h-full w-full motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500"
            >
              {state.seats.map((s) => (
                <path
                  key={s.no}
                  d={map.paths[s.no]}
                  fill={colors.get(s.party)}
                  className="cursor-pointer stroke-white transition-opacity dark:stroke-[#0b0d11]"
                  strokeWidth={1.2}
                  opacity={party && s.party !== party ? 0.15 : 1}
                  onPointerDown={(e) => (pointer.current = e.pointerType)}
                  onPointerEnter={(e) => {
                    pointer.current = e.pointerType
                    if (e.pointerType === 'mouse') setSelected(s.no)
                  }}
                  onClick={() => {
                    // A tap only selects the seat; the link below the map opens it
                    if (pointer.current !== 'mouse') return setSelected(s.no)
                    track('home_map_seat', 'hero_map')
                    router.push(s.href)
                  }}
                />
              ))}
              {seat && map.paths[seat.no] && (
                <path
                  d={map.paths[seat.no]}
                  fill="none"
                  className="stroke-neutral-950 dark:stroke-white"
                  strokeWidth={5}
                  strokeLinejoin="round"
                  pointerEvents="none"
                />
              )}
            </svg>
          ) : (
            <p className="flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400">
              {failed ? 'The map could not load. Search still works.' : 'Loading map…'}
            </p>
          )}
        </div>

        {(state.code === 'UP' || state.code === 'PB') && (
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            Boundaries adapted from{' '}
            <a href="https://github.com/datameet/maps" className="underline">
              DataMeet
            </a>
            ,{' '}
            <a href="https://creativecommons.org/licenses/by/2.5/in/" className="underline">
              CC BY 2.5 India
            </a>
            . Approximate, not an official record.
          </p>
        )}

        {/* Fixed height so the page does not move while the pointer crosses the map */}
        <div className="mt-4 min-h-[5.5rem]" aria-live="polite">
          {seat ? (
            <Link
              href={seat.href}
              onClick={() => track('home_map_readout', 'hero_map')}
              className="group flex items-center justify-between gap-4 rounded-sm bg-neutral-100 p-4 hover:bg-neutral-200 dark:bg-white/10 dark:hover:bg-white/15"
            >
              <span className="min-w-0">
                <span className="block text-xl font-bold">
                  {seat.name}
                  <span className="ml-2 text-base font-normal text-neutral-600 dark:text-neutral-300">
                    {seat.district}
                  </span>
                </span>
                <span className="mt-1 block text-base text-neutral-700 dark:text-neutral-200">
                  <span
                    aria-hidden="true"
                    className="mr-2 inline-block h-3 w-3"
                    style={{ backgroundColor: colors.get(seat.party) }}
                  />
                  {seat.winner} ({seat.party}) won by {seat.margin.toLocaleString('en-IN')} votes
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1"
              />
            </Link>
          ) : (
            <div role="group" aria-label={`Show one party's seats in ${state.name}`}>
              <p className="mb-2 text-base text-neutral-600 dark:text-neutral-300">
                Who won each seat in {state.year}. Pick a seat on the map, or a party below.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {state.parties.slice(0, 5).map((p) => (
                  <button
                    key={p.party}
                    type="button"
                    aria-pressed={party === p.party}
                    onClick={() => setParty(party === p.party ? null : p.party)}
                    className="flex min-h-9 items-center gap-2 rounded-sm px-1 text-base aria-pressed:bg-neutral-200 dark:aria-pressed:bg-white/15"
                  >
                    <span aria-hidden="true" className="h-3 w-3" style={{ backgroundColor: p.color }} />
                    {p.party}
                    <span className="font-bold tabular-nums">{p.seats}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
