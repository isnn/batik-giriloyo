import type { Lang } from '../content'

export const LANG_COOKIE = 'bg_lang'

export function readLangCookie(): string | undefined {
  return document.cookie.match(/(?:^|;\s*)bg_lang=([^;]+)/)?.[1]
}

export function writeLangCookie(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`
}

/** Same path in the other language: /id/product -> /en/product. */
export function swapLangPath(pathname: string, lang: Lang): string {
  return pathname.replace(/^\/(id|en)(?=\/|$)/, `/${lang}`)
}

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))
}

/** Top-level page blocks used to keep the reader in place across a language switch. */
const BLOCKS = 'main > *, footer'

export interface ReadingPosition {
  block: number
  offset: number
}

/** The block at the top of the viewport and how far into it the reader has scrolled. */
export function readingPosition(): ReadingPosition {
  const blocks = [...document.querySelectorAll(BLOCKS)]
  const block = Math.max(0, blocks.findIndex((el) => el.getBoundingClientRect().bottom > 0))
  return { block, offset: blocks[block]?.getBoundingClientRect().top ?? 0 }
}

/** Scroll so the same block sits where it was, even if the new language changed its height above. */
export function restoreReadingPosition({ block, offset }: ReadingPosition) {
  const el = document.querySelectorAll(BLOCKS)[block]
  if (el) window.scrollBy({ top: el.getBoundingClientRect().top - offset, behavior: 'instant' })
}
