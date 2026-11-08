import { describe, expect, it } from 'vitest'
import { getProducts } from '../content'
import { filterProducts, formatPrice } from './products'

describe('filterProducts', () => {
  const products = getProducts()

  it('counts Semua 8 / alami 4 / tulis 4', () => {
    expect(filterProducts(products, 'all')).toHaveLength(8)
    expect(filterProducts(products, 'alami')).toHaveLength(4)
    expect(filterProducts(products, 'sintetis')).toHaveLength(4)
  })

  it('keeps the design order, first four from the design', () => {
    expect(filterProducts(products, 'all').slice(0, 4).map((p) => p.name)).toEqual([
      'Parang',
      'Kawung',
      'Truntum',
      'Ceplok',
    ])
  })

  it('only returns products with the tag', () => {
    expect(filterProducts(products, 'alami').every((p) => p.tags.includes('alami'))).toBe(true)
  })
})

describe('formatPrice', () => {
  it('formats as Rp 850.000', () => {
    expect(formatPrice(850000)).toBe('Rp 850.000')
  })
})
