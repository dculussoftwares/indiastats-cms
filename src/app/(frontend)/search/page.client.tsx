'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'
import { trackViewed, trackImpression, track, PAGE_NAMES } from '@/analytics'

const PageClient: React.FC<{ query?: string; resultsCount?: number }> = ({ query, resultsCount }) => {
  /* Force the header to be dark mode while we have an image behind it */
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('light')
  }, [setHeaderTheme])

  useEffect(() => {
    trackViewed({ name: 'search_page',
      page_name: PAGE_NAMES.SEARCH_RESULTS,
      page_type: 'search',
      page_url: window.location.href,
      page_path: window.location.pathname,
    })
  }, [])

  useEffect(() => {
    const q = query?.trim()
    if (!q) return
    const props = {
      page_name: PAGE_NAMES.SEARCH_RESULTS,
      search_query: q.toLowerCase().slice(0, 100),
      results_count: resultsCount ?? 0,
    }
    trackImpression({ name: 'search_results', ...props })
    if (!resultsCount) track('search_no_results', { ...props, search_type: 'site' })
  }, [query, resultsCount])

  return <React.Fragment />
}

export default PageClient
