import { useMemo, useState } from 'react'
import type { Product, ProductTag } from '../content'

export type ProductFilter = 'all' | ProductTag
export const FILTERS: ProductFilter[] = ['all', 'alami', 'sintetis']

export function filterProducts(products: Product[], filter: ProductFilter): Product[] {
  return filter === 'all' ? products : products.filter((p) => p.tags.includes(filter))
}

export function useProductFilter(products: Product[]) {
  const [filter, setFilter] = useState<ProductFilter>('all')
  const visible = useMemo(() => filterProducts(products, filter), [products, filter])
  return { filter, setFilter, visible }
}

const priceFormat = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

/** "Rp 850.000" in both languages (spec). */
export function formatPrice(value: number): string {
  return priceFormat.format(value).replace(/\s/g, ' ')
}
