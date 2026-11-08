// Single entry point for site content. Components read content only through
// these functions so a headless CMS can replace the JSON files later.
import { config, type SiteConfig } from './config'
import en from './en.json'
import id from './id.json'
import gallery from './gallery.json'
import products from './products.json'
import stories from './stories.json'
import tours from './tours.json'

export type Lang = 'id' | 'en'
export const LANGS: Lang[] = ['id', 'en']
export const DEFAULT_LANG: Lang = 'id'

export type Content = typeof id
export type ProductTag = 'alami' | 'sintetis'

export interface Product {
  id: string
  name: string
  tags: ProductTag[]
  dimensions: string
  price: number
  image: string
  dummy: boolean
}

const content: Record<Lang, Content> = { id, en }

export function isLang(value: string | undefined): value is Lang {
  return value === 'id' || value === 'en'
}

export function getContent(lang: Lang): Content {
  return content[lang]
}

export function getProducts(): Product[] {
  return products as Product[]
}

export function getConfig(): SiteConfig {
  return config
}

export interface Story {
  slug: string
  /** ISO date, formatted per language at render time. */
  date: string
  image: string
  /** Shown on the homepage teaser. */
  featured: boolean
  /** Invented sample story. */
  dummy: boolean
  /** Body text is a placeholder, even for real stories. */
  bodyDummy: boolean
  title: string
  excerpt: string
  alt: string
  body: string[]
}

/** All stories in one language, newest first. */
export function getStories(lang: Lang): Story[] {
  return stories
    .map(({ id: textId, en: textEn, ...meta }) => ({ ...meta, ...(lang === 'id' ? textId : textEn) }))
    .sort((a, b) => b.date.localeCompare(a.date))
}

export interface TourTier {
  id: string
  /** Rupiah, or null when the price is given on request. */
  price: number | null
  image: string
  dummy: boolean
  name: string
  unit: string
  capacity: string
  audience: string
  includes: string[]
}

export function getTours(lang: Lang): TourTier[] {
  return tours.map(({ i18n, ...meta }) => ({ ...meta, ...i18n[lang] }))
}

export interface GalleryPhoto {
  image: string
  span: '' | 'wide' | 'tall'
  alt: string
}

export function getGallery(lang: Lang): GalleryPhoto[] {
  return gallery.map(({ i18n, image, span }) => ({ image, span: span as GalleryPhoto['span'], alt: i18n[lang] }))
}
