import { describe, expect, it } from 'vitest'
import { groupPrice } from './tours'

describe('groupPrice', () => {
  it('charges Rp 250.000 per block of 5', () => {
    expect(groupPrice(5)).toEqual({ total: 250_000, each: 50_000 })
    expect(groupPrice(10)).toEqual({ total: 500_000, each: 50_000 })
  })
  it('splits one block among fewer than 5 people', () => {
    expect(groupPrice(4)).toEqual({ total: 250_000, each: 62_500 })
  })
  it('rounds a started block up', () => {
    expect(groupPrice(6)).toEqual({ total: 500_000, each: 83_333 })
  })
  it('treats invalid input as one person', () => {
    expect(groupPrice(0).total).toBe(250_000)
  })
})
