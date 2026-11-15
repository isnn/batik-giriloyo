/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Public origin used in robots.txt and sitemap.xml. Override with SITE_URL for another host. */
const SITE_URL = (process.env.SITE_URL ?? 'https://batikgiriloyo.hokya.dev').replace(/\/$/, '')
const LANGS = ['id', 'en']
const PAGES = ['/', '/product', '/cerita', '/paket-wisata', '/fasilitas']

/** robots.txt and sitemap.xml for every page in both languages, built from the story list. */
function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      const stories: { slug: string }[] = JSON.parse(readFileSync('src/content/stories.json', 'utf8'))
      const paths = [...PAGES, ...stories.map((s) => `/cerita/${s.slug}`)]
      const urls = paths.flatMap((path) =>
        LANGS.map((lang) => {
          const links = LANGS.map(
            (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}/${l}${path}"/>`,
          ).join('\n')
          return `  <url>\n    <loc>${SITE_URL}/${lang}${path}</loc>\n${links}\n  </url>`
        }),
      )
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      })
    },
  }
}

/** Preload the two Latin font files so text renders in the brand fonts without waiting for the CSS. */
function preloadFonts(): Plugin {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const fonts = Object.keys(ctx.bundle ?? {}).filter((f) =>
          /(fraunces-latin-opsz-normal|manrope-latin-wght-normal)-[\w-]+\.woff2$/.test(f),
        )
        return fonts.map((f) => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head' as const,
        }))
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles(), preloadFonts()],
  build: {
    target: 'es2022',
  },
  test: {
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
})
