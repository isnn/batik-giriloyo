const files = import.meta.glob<string>('../assets/ornaments/*.svg', { eager: true, import: 'default' })

/**
 * The four supplied ornament SVGs (docs: Batik_Giriloyo_All_Ornaments_Smooth_SVG).
 * Geometry is untouched; only the canvas is trimmed to the artwork. `w`/`h` are
 * the viewBox size, so one shared scale gives every ornament the same line weight.
 */
export const ORNAMENTS = {
  'orn-01': { w: 920, h: 3010 }, // vertical floral, smooth
  'orn-02': { w: 2002, h: 2860 }, // floral corner
  'orn-03': { w: 958, h: 2824 }, // vertical floral
  'orn-04': { w: 1442, h: 2816 }, // curving vine
} as const

export type OrnamentId = keyof typeof ORNAMENTS

/** Ornament image URL by id, e.g. ornament('orn-03'). */
export function ornament(id: OrnamentId): string {
  const url = files[`../assets/ornaments/${id}.svg`]
  if (!url) throw new Error(`Unknown ornament ${id}`)
  return url
}
