'use client'

/**
 * Site-wide automatic analytics, mounted once in <Providers>.
 *
 * Every event automatically carries page_type, content_group and state_slug
 * (and district/assembly/year/post where the URL has them) via
 * `classifyRoute` in the tracker, so OpenPanel can answer "which section" and
 * "which state" is read most by breaking down any event by those properties.
 *
 * Events (snake_case):
 *  - page_viewed          every route change (incl. first load)
 *  - scroll_depth         25/50/75/100 % per page          [OpenPanel only]
 *  - page_engaged         30 s of active time on a page    [OpenPanel only]
 *  - content_read         scrolled ≥ 90 % with ≥ 15 s active time
 *  - page_engagement      on leaving a page: active seconds + max scroll [OpenPanel only]
 *  - file_downloaded      clicks on download links / data files
 *  - error_occurred       uncaught JS errors and promise rejections (capped)
 *  - web_vital            LCP / INP / CLS / FCP / TTFB      [OpenPanel only]
 */

import { usePathname } from 'next/navigation'
import { useReportWebVitals } from 'next/web-vitals'
import { useEffect, useRef } from 'react'

import { classifyRoute } from './route'
import { track } from './tracker'

const SCROLL_MILESTONES = [25, 50, 75, 100] as const
const ENGAGED_THRESHOLD_S = 30
const TITLE_SETTLE_MS = 600
const READ_SCROLL_PCT = 90
const READ_MIN_ACTIVE_S = 15
/** User counts as active if they interacted within this window. */
const IDLE_AFTER_MS = 30_000
const MAX_ERRORS_PER_LOAD = 10
const DOWNLOAD_EXT = /\.(csv|xlsx?|pdf|json|zip|png|jpe?g|svg|geojson)(\?|#|$)/i

const scrollPercent = (): number => {
  const doc = document.documentElement
  const scrollable = doc.scrollHeight - window.innerHeight
  if (scrollable <= 0) return 100
  return Math.min(100, Math.round((window.scrollY / scrollable) * 100))
}

const deviceClass = (): string => {
  const w = window.innerWidth
  return w < 768 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop'
}

const currentTheme = (): string | undefined =>
  document.documentElement.getAttribute('data-theme') ?? undefined

type WebVitalMetric = Parameters<Parameters<typeof useReportWebVitals>[0]>[0]

function reportWebVital(metric: WebVitalMetric) {
  track(
    'web_vital',
    {
      page_name: 'web_vital',
      metric_name: metric.name,
      // CLS is unitless (keep 3 decimals); others are ms
      metric_value: metric.name === 'CLS' ? Math.round(metric.value * 1000) / 1000 : Math.round(metric.value),
      metric_rating: (metric as { rating?: string }).rating,
      navigation_type: metric.navigationType,
    },
    { openPanelOnly: true },
  )
}

export function AnalyticsTracker() {
  const pathname = usePathname()
  const previousPath = useRef<string | null>(null)

  // Module-level callback: a stable reference, so Next.js doesn't re-register
  // observers (and re-report metrics) on every navigation.
  useReportWebVitals(reportWebVital)

  // ---------------- Page views, scroll, engagement ----------------
  useEffect(() => {
    if (!pathname) return

    const isLanding = previousPath.current === null
    const fromPath = previousPath.current
    previousPath.current = pathname
    // Captured now: by the time cleanup runs the browser URL is the next page's
    const pageUrl = window.location.href
    /** Fields that pin an event to THIS page even after the URL has moved on. */
    const thisPage = () => ({ ...classifyRoute(pathname), page_path: pathname, page_url: pageUrl })

    let viewSent = false
    // `settled` = the new route's <title> has been applied
    const sendView = (settled: boolean) => {
      if (viewSent) return
      viewSent = true
      const title = settled ? document.title : undefined
      track(
        'page_viewed',
        {
          ...thisPage(),
          page_name: title || pathname,
          page_title: title || undefined,
          is_landing: isLanding,
          previous_path: fromPath ?? undefined,
          referrer_host: isLanding && document.referrer ? safeHost(document.referrer) : undefined,
          device_class: deviceClass(),
          theme: currentTheme(),
        },
        { openPanelOnly: true },
      )
    }

    // Let the new route's <title> settle before reading it (App Router
    // applies metadata after the route commits). If the visitor leaves
    // sooner, cleanup still sends the view, without the title.
    const viewTimer = window.setTimeout(() => sendView(true), TITLE_SETTLE_MS)

    let activeSeconds = 0
    /** Active seconds not yet reported in a page_engagement event. */
    let unreportedSeconds = 0
    let maxScroll = 0
    let lastInteraction = Date.now()
    let engagedSent = false
    let readSent = false
    const milestonesSent = new Set<number>()

    const checkRead = () => {
      if (!readSent && maxScroll >= READ_SCROLL_PCT && activeSeconds >= READ_MIN_ACTIVE_S) {
        readSent = true
        track('content_read', { page_name: document.title, active_seconds: activeSeconds })
      }
    }

    const onScroll = () => {
      lastInteraction = Date.now()
      const pct = scrollPercent()
      if (pct > maxScroll) maxScroll = pct
      for (const m of SCROLL_MILESTONES) {
        if (pct >= m && !milestonesSent.has(m)) {
          milestonesSent.add(m)
          track('scroll_depth', { page_name: document.title, percent: m }, { openPanelOnly: true })
        }
      }
      checkRead()
    }

    const onInteract = () => {
      lastInteraction = Date.now()
    }

    const tick = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return
      if (Date.now() - lastInteraction > IDLE_AFTER_MS) return
      activeSeconds += 1
      unreportedSeconds += 1
      if (!engagedSent && activeSeconds >= ENGAGED_THRESHOLD_S) {
        engagedSent = true
        track('page_engaged', { page_name: document.title, active_seconds: activeSeconds }, { openPanelOnly: true })
      }
      checkRead()
    }, 1000)

    // Reports non-overlapping segments: each event carries only the active time
    // since the previous one, so summing active_seconds per page is correct even
    // when the tab is hidden and shown again several times.
    const sendLeave = (reason: 'navigate' | 'hidden') => {
      if (unreportedSeconds < 1) return
      const segmentSeconds = unreportedSeconds
      unreportedSeconds = 0
      // On navigation this runs after the URL has changed, so describe the page
      // being left explicitly instead of letting the tracker read the new URL.
      track(
        'page_engagement',
        {
          ...thisPage(),
          active_seconds: segmentSeconds,
          total_active_seconds: activeSeconds,
          max_scroll_percent: maxScroll,
          exit_reason: reason,
        },
        { openPanelOnly: true },
      )
    }

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') sendLeave('hidden')
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointerdown', onInteract, { passive: true })
    window.addEventListener('keydown', onInteract)
    window.addEventListener('mousemove', onInteract, { passive: true })
    window.addEventListener('touchstart', onInteract, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    // Pages shorter than the viewport count as fully scrolled
    const initialScroll = window.setTimeout(onScroll, 1000)

    return () => {
      window.clearTimeout(viewTimer)
      sendView(false)
      sendLeave('navigate')
      window.clearTimeout(initialScroll)
      window.clearInterval(tick)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointerdown', onInteract)
      window.removeEventListener('keydown', onInteract)
      window.removeEventListener('mousemove', onInteract)
      window.removeEventListener('touchstart', onInteract)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [pathname])

  // ---------------- Downloads & errors (once per load) ----------------
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.('a')
      if (!anchor) return
      const href = anchor.getAttribute('href') ?? ''
      const isDownload = anchor.hasAttribute('download') || DOWNLOAD_EXT.test(href)
      if (!isDownload) return
      const fileName =
        anchor.getAttribute('download') || href.split(/[?#]/)[0]?.split('/').pop() || 'unknown'
      const ext = fileName.includes('.') ? fileName.split('.').pop()?.toLowerCase() : undefined
      track('file_downloaded', {
        page_name: document.title,
        file_name: fileName.slice(0, 120),
        file_type: ext,
        link_host: href.startsWith('http') ? safeHost(href) : 'self',
      })
    }

    let errorCount = 0
    const report = (props: Record<string, unknown>) => {
      if (errorCount >= MAX_ERRORS_PER_LOAD) return
      errorCount += 1
      track('error_occurred', { page_name: document.title, ...props })
    }

    const onError = (event: ErrorEvent) => {
      const message = String(event.message || '')
      const source = event.filename || ''
      // Browser noise and extensions, not our bugs
      if (/ResizeObserver loop|Script error\.?$/.test(message)) return
      if (/^(chrome|moz|safari)-extension:/.test(source)) return
      report({
        error_type: 'js_error',
        error_message: message.slice(0, 200),
        error_source: source ? source.split('?')[0]?.split('/').slice(-2).join('/') : undefined,
        error_line: event.lineno || undefined,
        error_stack: event.error?.stack?.slice(0, 1000),
      })
    }

    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason
      const message = reason instanceof Error ? reason.message : String(reason ?? '')
      if (/AbortError|aborted/i.test(message)) return
      report({
        error_type: 'unhandled_rejection',
        error_message: message.slice(0, 200),
        error_stack: reason instanceof Error ? reason.stack?.slice(0, 1000) : undefined,
      })
    }

    document.addEventListener('click', onClick, { capture: true })
    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onRejection)
    return () => {
      document.removeEventListener('click', onClick, { capture: true })
      window.removeEventListener('error', onError)
      window.removeEventListener('unhandledrejection', onRejection)
    }
  }, [])

  return null
}

function safeHost(url: string): string | undefined {
  try {
    return new URL(url).host
  } catch {
    return undefined
  }
}
