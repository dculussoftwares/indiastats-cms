'use client'

import * as React from 'react'

import { getPageContext, PAGE_NAMES, setPageContext, trackClicked, trackViewed } from '@/analytics'
import { getCurrentUTM } from '@/utilities/utm'

/** Page view, plus clicks on any server-rendered link marked with data-track. */
export function HomeTracker({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    setPageContext({
      page_name: PAGE_NAMES.HOMEPAGE,
      page_url: window.location.href,
      page_path: window.location.pathname,
      ...getCurrentUTM(window.location.search),
    })
    trackViewed({
      name: 'home_page',
      page_name: PAGE_NAMES.HOMEPAGE,
      page_url: window.location.href,
      page_path: window.location.pathname,
    })
  }, [])

  return (
    <div
      onClick={(e) => {
        const link = (e.target as HTMLElement).closest<HTMLElement>('[data-track]')
        if (!link) return
        trackClicked({
          name: 'link',
          page_name: getPageContext().page_name || 'Homepage',
          link_name: link.dataset.track!,
          link_location: link.closest('section')?.id || 'home',
        })
      }}
    >
      {children}
    </div>
  )
}
