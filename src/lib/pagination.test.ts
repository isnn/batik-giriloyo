import { describe, expect, it } from 'vitest'
import { pageList, paginate } from './pagination'

const items = Array.from({ length: 45 }, (_, i) => i + 1)

describe('paginate', () => {
  it('shows 20 per page by default', () => {
    const p = paginate(items, 1)
    expect(p.items).toHaveLength(20)
    expect(p).toMatchObject({ page: 1, pages: 3, from: 1, to: 20, total: 45 })
  })
  it('returns the remainder on the last page', () => {
    expect(paginate(items, 3)).toMatchObject({ items: [41, 42, 43, 44, 45], from: 41, to: 45 })
  })
  it('clamps out-of-range and invalid pages', () => {
    expect(paginate(items, 99).page).toBe(3)
    expect(paginate(items, 0).page).toBe(1)
    expect(paginate(items, Number.NaN).page).toBe(1)
  })
  it('handles an empty list', () => {
    expect(paginate([], 2)).toMatchObject({ items: [], page: 1, pages: 1, from: 0, to: 0 })
  })
})

describe('pageList', () => {
  it('lists every page when there are few', () => {
    expect(pageList(2, 3)).toEqual([1, 2, 3])
  })
  it('collapses long runs into gaps', () => {
    expect(pageList(6, 12)).toEqual([1, null, 5, 6, 7, null, 12])
    expect(pageList(1, 12)).toEqual([1, 2, null, 12])
  })
  it('fills a single-page gap with the page itself', () => {
    expect(pageList(4, 12)).toEqual([1, 2, 3, 4, 5, null, 12])
  })
})
