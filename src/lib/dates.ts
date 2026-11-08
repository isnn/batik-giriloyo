import type { Lang } from '../content'

const LOCALES: Record<Lang, string> = { id: 'id-ID', en: 'en-GB' }

/** "2016-10-02" -> "2 Oktober 2016" / "2 October 2016". Parsed as a calendar date, so no timezone shift. */
export function formatDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat(LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d)),
  )
}
