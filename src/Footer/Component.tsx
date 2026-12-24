import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { getAllStates } from '@/config/states'
import { getLatestElectionYear } from '@/utilities/seoMeta'

const POLICY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Terms', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
]

// States whose caste-demographics page has data (the page 404s for the others)
const CASTE_DEMOGRAPHICS_STATES = new Set(['TN'])

type FooterLink = { label: string; href: string }

function getSiteLinkColumns(): { heading: string; links: FooterLink[] }[] {
  const stateColumns = getAllStates().map((state) => {
    const base = `/${state.slug}`
    const latestYear = getLatestElectionYear(state)
    const links: FooterLink[] = [
      { label: 'Dashboard', href: `${base}/dashboard` },
      { label: 'Assembly map', href: `${base}/assembly-map` },
      { label: 'Election results', href: `${base}/election-results` },
    ]
    if (latestYear) {
      links.push({
        label: `${latestYear} election analysis`,
        href: `${base}/election-analysis/${latestYear}`,
      })
    }
    if (state.reservedSeatsPage) {
      links.push({ label: 'Reserved constituencies', href: `${base}/reserved-constituencies` })
    }
    if (CASTE_DEMOGRAPHICS_STATES.has(state.code)) {
      links.push({ label: 'Caste demographics', href: `${base}/caste-demographics` })
    }
    return { heading: state.name, links }
  })

  return [
    ...stateColumns,
    {
      heading: 'Analysis & Data',
      links: [
        { label: 'All posts', href: '/posts' },
        { label: 'Methodology', href: '/methodology' },
        { label: 'Election data table', href: '/election-data' },
        { label: 'About', href: '/about' },
      ],
    },
  ]
}

export async function Footer() {
  const footerData: Footer = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []

  return (
    <footer className="mt-auto border-t border-border bg-black dark:bg-card text-white">
      <div className="container py-8 gap-8 flex flex-col md:flex-row md:justify-between">
        <Link className="flex items-center" href="/">
          <Logo variant="light" />
        </Link>

        <div className="flex flex-col-reverse items-start md:flex-row gap-4 md:items-center">
          <ThemeSelector />
          <a
            href="https://github.com/dculussoftwares/indiastats-cms"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded border border-white/20 px-3 py-1.5 text-xs text-white/70 hover:border-white/50 hover:text-white transition-colors"
          >
            <svg viewBox="0 0 16 16" className="w-4 h-4 fill-current" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
            Star on GitHub
          </a>
          <nav className="flex flex-col md:flex-row gap-4">
            {navItems.map(({ link }, i) => {
              return <CMSLink className="text-white" key={i} {...link} />
            })}
          </nav>
        </div>
      </div>

      {/* Site links — server-rendered so crawlers can reach every section from any page */}
      <div className="border-t border-white/10">
        <nav aria-label="Site sections" className="container py-6">
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
            {getSiteLinkColumns().map((column) => (
              <div key={column.heading} className="min-w-0">
                <h2 className="mb-3 border-l-4 border-red-600 pl-2 text-xs font-semibold uppercase tracking-wide text-white">
                  {column.heading}
                </h2>
                <ul className="space-y-1.5">
                  {column.links.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-sm text-white/60 transition-colors hover:text-white"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      </div>

      {/* Policy links — always present regardless of CMS nav */}
      <div className="border-t border-white/10">
        <div className="container py-4 flex flex-wrap gap-x-6 gap-y-2 justify-between items-center">
          <p className="text-white/50 text-xs">
            © {new Date().getFullYear()} IndiaStats.org. Data sourced from the Election Commission
            of India.
          </p>
          <nav className="flex flex-wrap gap-x-5 gap-y-1">
            {POLICY_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="text-white/60 hover:text-white text-xs transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
