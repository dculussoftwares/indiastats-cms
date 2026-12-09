'use client'
import * as React from 'react'
import Link from 'next/link'
import { FileText } from 'lucide-react'
import { trackViewed, PAGE_NAMES } from '@/analytics'
import type { BoothRow } from '../data'

interface BoothPageClientProps {
  /** Loaded on the server so the booth facts are in the initial HTML. */
  booth: BoothRow
  assemblyName: string
  districtName: string
  stateName: string
  isReservedAc: boolean
  assemblyUrl: string
  districtUrl: string
  stateSlug: string
}

export function BoothPageClient({
  booth,
  assemblyName,
  districtName,
  stateName,
  isReservedAc,
  assemblyUrl,
  districtUrl,
  stateSlug,
}: BoothPageClientProps) {
  React.useEffect(() => {
    trackViewed({
      name: 'booth_detail_page',
      booth_id: booth.boothId,
      page_name: PAGE_NAMES.BOOTH_DETAIL,
      page_type: 'other',
      page_url: window.location.href,
      page_path: window.location.pathname,
    })
  }, [booth.boothId])

  const intro =
    `Polling booth ${booth.boothNo} is one of the polling stations of ${assemblyName} assembly constituency ` +
    `in ${districtName} district, ${stateName}.` +
    (isReservedAc ? ` ${assemblyName} is a reserved constituency.` : '')

  return (
    <div className="py-6">
      <header className="mb-6">
        <div className="border-l-4 border-red-600 pl-4 py-2">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Polling Booth {booth.boothNo}, {assemblyName}
          </h1>
          <p className="text-xs uppercase tracking-wide text-muted-foreground mt-1">
            {districtName} district, {stateName}
          </p>
        </div>
        <p className="mt-4 max-w-3xl text-sm md:text-base text-foreground">{intro}</p>
      </header>

      <section aria-labelledby="booth-details-heading" className="mb-6 rounded border border-border bg-card p-4">
        <h2 id="booth-details-heading" className="border-l-4 border-red-600 pl-3 text-lg font-bold mb-4">
          Booth details
        </h2>
        <dl className="grid gap-4 md:grid-cols-2 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Booth number</dt>
            <dd className="font-medium">{booth.boothNo}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Assembly constituency</dt>
            <dd className="font-medium">
              {assemblyName}
              {isReservedAc ? ' (reserved)' : ''}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Polling station</dt>
            <dd className="font-medium whitespace-pre-line">{booth.wardAddress || 'Not available'}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Areas covered</dt>
            <dd className="font-medium whitespace-pre-line">{booth.streetName || 'Not available'}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="booth-roll-heading" className="mb-6 rounded border border-border bg-card p-4">
        <h2 id="booth-roll-heading" className="border-l-4 border-red-600 pl-3 text-lg font-bold mb-3">
          Voter list
        </h2>
        {booth.pdfLink ? (
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="flex-1 text-sm text-muted-foreground">
              The electoral roll for this booth is published by the Election Commission as a PDF.
            </p>
            <a
              href={booth.pdfLink}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              <FileText className="h-4 w-4 mr-2" />
              View voter list PDF
            </a>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Voter list PDF not available for this booth.</p>
        )}
      </section>

      <nav aria-label="Related pages" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <Link href={`${assemblyUrl}/booths`} className="text-red-600 hover:underline">
          All booths in {assemblyName}
        </Link>
        <Link href={assemblyUrl} className="text-red-600 hover:underline">
          {assemblyName} assembly profile
        </Link>
        <Link href={districtUrl} className="text-red-600 hover:underline">
          {districtName} district
        </Link>
        <Link href={`/${stateSlug}/assembly-map`} className="text-red-600 hover:underline">
          {stateName} assembly map
        </Link>
      </nav>
    </div>
  )
}

export default BoothPageClient
