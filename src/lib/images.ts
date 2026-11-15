// Responsive copies built by scripts/responsive-images.mjs: <id>-<width>.webp.
const files = import.meta.glob<string>('../assets/responsive/*.webp', {
  eager: true,
  import: 'default',
})

const variants = new Map<string, { width: number; url: string }[]>()
for (const [path, url] of Object.entries(files)) {
  const match = path.match(/\/([^/]+)-(\d+)\.webp$/)
  if (!match) continue
  const list = variants.get(match[1]) ?? []
  list.push({ width: Number(match[2]), url })
  variants.set(match[1], list)
}
for (const list of variants.values()) list.sort((a, b) => a.width - b.width)

function widths(id: string) {
  const list = variants.get(id)
  if (!list) throw new Error(`Unknown image ${id}`)
  return list
}

/** Largest served copy of a photo, e.g. image('bg-004'). Used where srcset does not apply. */
export function image(id: string): string {
  return widths(id).at(-1)!.url
}

/** `srcset` value listing every served width of a photo. */
export function srcSet(id: string): string {
  return widths(id)
    .map((v) => `${v.url} ${v.width}w`)
    .join(', ')
}

/** Props for a responsive <img>; `sizes` is the rendered width, so phones download a small copy. */
export function img(id: string, sizes: string) {
  return { src: image(id), srcSet: srcSet(id), sizes }
}

/** `sizes` values for the layouts used on the site. */
export const SIZES = {
  full: '100vw',
  half: '(min-width: 1024px) 50vw, 100vw',
  third: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  quarter: '(min-width: 1024px) 25vw, (min-width: 390px) 50vw, 100vw',
}
