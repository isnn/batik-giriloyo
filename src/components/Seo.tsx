import { useLang } from '../lib/i18n'

const ORIGIN = typeof window === 'undefined' ? '' : window.location.origin

/** Per-page head tags; React 19 hoists these into <head>. */
export default function Seo({ title, description, path }: { title: string; description: string; path: string }) {
  const lang = useLang()
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={lang === 'id' ? 'id_ID' : 'en_US'} />
      <meta property="og:url" content={`${ORIGIN}/${lang}${path}`} />
      <link rel="canonical" href={`${ORIGIN}/${lang}${path}`} />
      <link rel="alternate" hrefLang="id" href={`${ORIGIN}/id${path}`} />
      <link rel="alternate" hrefLang="en" href={`${ORIGIN}/en${path}`} />
      <link rel="alternate" hrefLang="x-default" href={`${ORIGIN}/id${path}`} />
    </>
  )
}
