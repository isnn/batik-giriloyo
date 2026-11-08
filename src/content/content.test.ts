import { describe, expect, it } from 'vitest'
import { getContent, getGallery, getProducts, getStories, getTours } from './index'
import { image } from '../lib/images'

function keyPaths(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) return value.flatMap((v, i) => keyPaths(v, `${prefix}[${i}]`))
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k))
  return [prefix]
}

describe('content', () => {
  it('has 8 products, 4 dummy, tags only alami|sintetis', () => {
    const products = getProducts()
    expect(products).toHaveLength(8)
    expect(products.filter((p) => p.dummy)).toHaveLength(4)
    for (const p of products) for (const t of p.tags) expect(['alami', 'sintetis']).toContain(t)
  })

  it('id and en have the same keys', () => {
    expect(keyPaths(getContent('en'))).toEqual(keyPaths(getContent('id')))
  })

  it('has 45 stories with unique slugs, 3 featured real ones, same in both languages', () => {
    const id = getStories('id')
    const en = getStories('en')
    expect(id).toHaveLength(45)
    expect(new Set(id.map((s) => s.slug)).size).toBe(45)
    expect(id.filter((s) => s.featured && !s.dummy)).toHaveLength(3)
    expect(en.map((s) => s.slug)).toEqual(id.map((s) => s.slug))
    for (const s of id) expect(() => image(s.image)).not.toThrow()
  })

  it('has 4 tour tiers and 12 gallery photos with alt text in both languages', () => {
    expect(getTours('id').map((t) => t.id)).toEqual(['privat', 'pasangan', 'keluarga', 'rombongan'])
    expect(keyPaths(getTours('en'))).toEqual(keyPaths(getTours('id')))
    for (const lang of ['id', 'en'] as const) {
      const photos = getGallery(lang)
      expect(photos).toHaveLength(12)
      for (const p of photos) {
        expect(p.alt.length).toBeGreaterThan(0)
        expect(() => image(p.image)).not.toThrow()
      }
    }
  })
})
