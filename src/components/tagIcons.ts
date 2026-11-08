import type { ProductTag } from '../content'
import { Drop, Leaf } from './Icons'

/** Warna alami gets a leaf (plant dyes), warna sintetis a dye drop. */
export const TAG_ICONS: Record<ProductTag, typeof Leaf> = { alami: Leaf, sintetis: Drop }
