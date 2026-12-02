import { describe, expect, test } from 'vitest'

import { classifyRoute } from '../route'

describe('classifyRoute', () => {
  test.each([
    ['/', { page_type: 'home', content_group: 'home' }],
    ['/tamil-nadu', { page_type: 'state_home', content_group: 'state_overview', state_slug: 'tamil-nadu' }],
    [
      '/tamil-nadu/assembly/chennai/mylapore',
      { page_type: 'assembly', content_group: 'constituency', state_slug: 'tamil-nadu', district_slug: 'chennai', assembly_slug: 'mylapore' },
    ],
    [
      '/uttar-pradesh/assembly/agra/agra-cantt/booths',
      { page_type: 'booths', content_group: 'constituency', state_slug: 'uttar-pradesh', assembly_slug: 'agra-cantt' },
    ],
    ['/tamil-nadu/assembly/chennai/mylapore/booths/42', { page_type: 'booth', booth_id: '42' }],
    ['/tamil-nadu/district/madurai', { page_type: 'district', district_slug: 'madurai' }],
    ['/tamil-nadu/election-analysis/2021', { page_type: 'election_analysis', content_group: 'elections', election_year: 2021 }],
    ['/tamil-nadu/election-predictions/3/foo', { page_type: 'election_predictions', predictor_id: '3' }],
    ['/uttar-pradesh/former-constituencies/2007/12', { page_type: 'former_constituencies', election_year: 2007, former_ac_no: '12' }],
    ['/tamil-nadu/election-results', { page_type: 'election_results', state_slug: 'tamil-nadu' }],
    ['/posts', { page_type: 'blog_list', content_group: 'blog' }],
    ['/posts/page/2', { page_type: 'blog_list' }],
    ['/posts/tn-2026-preview', { page_type: 'blog_post', content_group: 'blog', post_slug: 'tn-2026-preview' }],
    ['/pages/faq', { page_type: 'cms_page', cms_page_slug: 'faq' }],
    ['/about', { page_type: 'static', content_group: 'info' }],
    ['/search', { page_type: 'search', content_group: 'tools' }],
    ['/election-data', { page_type: 'election_data', content_group: 'elections' }],
  ])('%s', (path, expected) => {
    expect(classifyRoute(path)).toMatchObject(expected)
  })

  test('non-state routes carry no state_slug', () => {
    expect(classifyRoute('/posts/x').state_slug).toBeUndefined()
    expect(classifyRoute('/about').state_slug).toBeUndefined()
  })

  test('ignores query and decodes segments', () => {
    expect(classifyRoute('/posts/caf%C3%A9?x=1')).toMatchObject({ post_slug: 'café' })
  })
})

describe('normalizeProperties route enrichment', () => {
  test('classifies an explicit page_path instead of the live URL', async () => {
    const { normalizeProperties } = await import('../tracker')
    const props = normalizeProperties({ page_name: 'x', page_path: '/tamil-nadu/dashboard' })
    expect(props).toMatchObject({ page_type: 'dashboard', state_slug: 'tamil-nadu' })
    expect(props.district_slug).toBeUndefined()
  })

  test('enriches events sent without properties', async () => {
    const { normalizeProperties } = await import('../tracker')
    expect(normalizeProperties()).toHaveProperty('page_type')
  })
})

describe('normalizeProperties live URL', () => {
  test('live page_path wins over stale page context', async () => {
    const { normalizeProperties, setPageContext, clearPageContext } = await import('../tracker')
    setPageContext({ page_name: 'Old', page_path: '/stale/path', page_url: 'https://x/stale/path' })
    const props = normalizeProperties({ page_name: 'New' })
    expect(props.page_path).toBe(window.location.pathname)
    expect(props.page_url).toBe(window.location.href)
    clearPageContext()
  })
})
