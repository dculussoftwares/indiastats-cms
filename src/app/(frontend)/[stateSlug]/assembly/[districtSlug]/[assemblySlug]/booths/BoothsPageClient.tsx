'use client'
import * as React from 'react'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import { trackViewed, trackClicked, getPageContext, setPageContext } from '@/analytics'
import { getCurrentUTM } from '@/utilities/utm'
import type { BoothRow } from './data'

interface BoothsPageClientProps {
  /** Every booth of the assembly, loaded on the server so the table is in the initial HTML. */
  booths: BoothRow[]
  assemblyId: string
  assemblyName: string
  /** e.g. /tamil-nadu/assembly/chennai/virugampakkam/booths */
  boothBaseUrl: string
}

function trackLink(linkName: string) {
  const pageContext = getPageContext()
  trackClicked({
    name: 'link',
    page_name: pageContext.page_name || 'Booths',
    link_name: linkName,
    link_location: 'booths_table',
  })
}

export function BoothsPageClient({
  booths,
  assemblyId,
  assemblyName,
  boothBaseUrl,
}: BoothsPageClientProps) {
  const [searchTerm, setSearchTerm] = React.useState('')

  React.useEffect(() => {
    setPageContext({
      page_name: 'Booths',
      page_url: window.location.href,
      page_path: window.location.pathname,
      ...getCurrentUTM(window.location.search),
    })
    trackViewed({
      name: 'booths_page',
      page_name: 'Booths',
      page_url: window.location.href,
      page_path: window.location.pathname,
      page_type: 'other',
      assembly_id: assemblyId,
    })
  }, [assemblyId])

  const filteredBooths = React.useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return booths
    return booths.filter(
      (booth) =>
        booth.boothNo.toLowerCase().includes(term) ||
        booth.boothId.toLowerCase().includes(term) ||
        booth.wardAddress.toLowerCase().includes(term) ||
        booth.streetName.toLowerCase().includes(term),
    )
  }, [booths, searchTerm])

  if (booths.length === 0) return null

  const hasAreas = booths.some((b) => b.streetName)

  return (
    <section aria-labelledby="booth-list-heading" className="rounded border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
        <h2 id="booth-list-heading" className="border-l-4 border-red-600 pl-3 text-lg font-bold">
          All {booths.length} booths in {assemblyName}
          {searchTerm && (
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              ({filteredBooths.length} matching)
            </span>
          )}
        </h2>
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <Input
            type="search"
            aria-label="Search booths by number, polling station or area"
            placeholder="Search booths..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {filteredBooths.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">No booths match your search</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm [&_td]:border-t [&_td]:border-border [&_td]:px-4 [&_td]:py-2 [&_td]:align-top [&_th]:px-4 [&_th]:py-2 [&_th]:text-left [&_th]:text-xs [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-muted-foreground">
            <caption className="sr-only">
              Polling booths of {assemblyName} assembly constituency
            </caption>
            <thead>
              <tr>
                <th scope="col">Booth no.</th>
                <th scope="col">Polling station</th>
                {hasAreas && <th scope="col">Areas covered</th>}
                <th scope="col">Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooths.map((booth) => (
                <tr key={booth.id}>
                  <td className="font-medium">{booth.boothNo}</td>
                  <td>{booth.wardAddress || '-'}</td>
                  {hasAreas && <td>{booth.streetName || '-'}</td>}
                  <td className="whitespace-nowrap">
                    <Link
                      href={`${boothBaseUrl}/${booth.boothId}`}
                      prefetch={false}
                      className="text-red-600 hover:underline"
                      onClick={() => trackLink('view_booth_details')}
                    >
                      Booth {booth.boothNo}
                    </Link>
                    {booth.pdfLink && (
                      <>
                        {' · '}
                        <a
                          href={booth.pdfLink}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="text-muted-foreground hover:underline"
                          onClick={() => trackLink('download_booth_pdf')}
                        >
                          Voter list PDF
                        </a>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default BoothsPageClient
