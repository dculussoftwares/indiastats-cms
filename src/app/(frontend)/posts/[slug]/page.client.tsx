'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'
import { track } from '@/analytics'

export interface PostAnalytics {
  post_slug: string
  post_title: string
  post_categories: string[]
  post_authors: string[]
  published_at?: string | null
}

const PageClient: React.FC<{ analytics?: PostAnalytics }> = ({ analytics }) => {
  /* Force the header to be dark mode while we have an image behind it */
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  }, [setHeaderTheme])

  const slug = analytics?.post_slug
  useEffect(() => {
    if (!analytics) return
    const published = analytics.published_at ? new Date(analytics.published_at) : null
    const ageDays =
      published && !Number.isNaN(published.getTime())
        ? Math.max(0, Math.floor((Date.now() - published.getTime()) / 86_400_000))
        : undefined
    track('post_viewed', {
      page_name: 'Blog Post',
      post_slug: analytics.post_slug,
      post_title: analytics.post_title,
      // First category/author as plain strings so OpenPanel can break down by them
      post_category: analytics.post_categories[0] ?? 'uncategorized',
      post_categories: analytics.post_categories.join(','),
      post_author: analytics.post_authors[0],
      post_age_days: ageDays,
    })
    // Fire once per post, not on every re-render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  return <React.Fragment />
}

export default PageClient
