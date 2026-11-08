const files = import.meta.glob<string>('../assets/placeholders/*.webp', {
  eager: true,
  import: 'default',
})

/** Placeholder image URL by asset id, e.g. image('bg-004'). */
export function image(id: string): string {
  const url = files[`../assets/placeholders/${id}.webp`]
  if (!url) throw new Error(`Unknown image ${id}`)
  return url
}
