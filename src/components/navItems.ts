import type { Content, Lang } from '../content'

export type NavKey = 'home' | 'collection' | 'tours' | 'order' | 'contact' | 'more'

/** Homepage section each nav item scrolls to; Beranda goes to the top. */
const SECTIONS: Record<Exclude<NavKey, 'home' | 'more'>, string> = {
  collection: 'koleksi',
  tours: 'paket-wisata',
  order: 'cara-order',
  contact: 'kontak',
}

/** For now every item lands on the homepage; the product page is reached from the Koleksi section. */
export function navItems(lang: Lang, t: Content): { key: NavKey; label: string; to: string }[] {
  return [
    { key: 'home', label: t.nav.home, to: `/${lang}/` },
    { key: 'collection', label: t.nav.collection, to: `/${lang}/#${SECTIONS.collection}` },
    { key: 'tours', label: t.nav.tours, to: `/${lang}/#${SECTIONS.tours}` },
    { key: 'order', label: t.nav.order, to: `/${lang}/#${SECTIONS.order}` },
    { key: 'contact', label: t.nav.contact, to: `/${lang}/#${SECTIONS.contact}` },
  ]
}

/** Home sections that live under the "Lainnya" dropdown instead of the main bar. */
const MORE_SECTIONS = ['cerita', 'galeri', 'testimoni', 'fasilitas'] as const

export function moreItems(lang: Lang, t: Content): { label: string; to: string }[] {
  const labels = [t.nav.stories, t.nav.gallery, t.nav.testimonials, t.nav.venue]
  return MORE_SECTIONS.map((id, i) => ({ label: labels[i], to: `/${lang}/#${id}` }))
}

/** Active homepage item for a URL hash such as "#kontak". */
export function activeForHash(hash: string): NavKey {
  const key = (Object.keys(SECTIONS) as (keyof typeof SECTIONS)[]).find((k) => `#${SECTIONS[k]}` === hash)
  if (key) return key
  if ((MORE_SECTIONS as readonly string[]).some((id) => `#${id}` === hash)) return 'more'
  return 'home'
}
