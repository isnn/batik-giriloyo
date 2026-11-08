import { expect, test, type Page } from '@playwright/test'

const WIDTHS = [360, 390, 414, 768, 1024, 1440]
const LANGS = ['id', 'en']
const PAGES = [
  { name: 'home', path: '/' },
  { name: 'product', path: '/product' },
  { name: 'stories', path: '/cerita' },
  { name: 'stories-p3', path: '/cerita?page=3' },
  { name: 'story', path: '/cerita/hari-batik-nasional-2016' },
  { name: 'tours', path: '/paket-wisata' },
  { name: 'venue', path: '/fasilitas' },
]
const SECTIONS = ['header', 'main > section', 'footer']

/** Pairs of visible text elements or controls whose boxes intersect. */
async function findOverlaps(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const selector = 'h1,h2,h3,p,a,button,address,li > span,strong'
    // Visible box: the element's rect clipped by every scrolling/clipping ancestor (e.g. the carousel track).
    const visibleRect = (el: HTMLElement) => {
      let { left, top, right, bottom } = el.getBoundingClientRect()
      for (let p = el.parentElement; p; p = p.parentElement) {
        if (getComputedStyle(p).overflowX === 'visible') continue
        const c = p.getBoundingClientRect()
        left = Math.max(left, c.left)
        top = Math.max(top, c.top)
        right = Math.min(right, c.right)
        bottom = Math.min(bottom, c.bottom)
      }
      return { left, top, right, bottom }
    }
    const els = [...document.querySelectorAll<HTMLElement>(selector)].filter((el) => {
      const r = visibleRect(el)
      const style = getComputedStyle(el)
      return r.right - r.left > 1 && r.bottom - r.top > 1 && style.visibility !== 'hidden' && !el.closest('[hidden], .sr-only')
    })
    const label = (el: HTMLElement) => `${el.tagName.toLowerCase()}("${(el.textContent ?? '').trim().slice(0, 30)}")`
    const out: string[] = []
    for (let i = 0; i < els.length; i++) {
      for (let j = i + 1; j < els.length; j++) {
        const a = els[i]
        const b = els[j]
        if (a.contains(b) || b.contains(a)) continue
        const ra = visibleRect(a)
        const rb = visibleRect(b)
        const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left)
        const h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top)
        if (w > 2 && h > 2) out.push(`${label(a)} x ${label(b)}`)
      }
    }
    return out
  })
}

for (const lang of LANGS) {
  for (const { name, path } of PAGES) {
    for (const width of WIDTHS) {
      test(`${name} ${lang} ${width}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.goto(`/${lang}${path}`, { waitUntil: 'networkidle' })
        await page.evaluate(() => document.fonts.ready)
        // Load lazy images before the full-page shot.
        await page.evaluate(() =>
          document.querySelectorAll('img[loading="lazy"]').forEach((img) => img.setAttribute('loading', 'eager')),
        )
        await page.waitForLoadState('networkidle')

        const dir = `qa/screens/${width}-${lang}`
        await page.screenshot({ path: `${dir}/${name}-full.png`, fullPage: true })
        if (name === 'home') {
          const sections = page.locator(SECTIONS.join(', '))
          const count = await sections.count()
          for (let i = 0; i < count; i++) {
            await sections.nth(i).screenshot({ path: `${dir}/${name}-b${i}.png` })
          }
        }

        const scroll = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }))
        expect(scroll.scrollWidth, 'horizontal scroll').toBeLessThanOrEqual(scroll.innerWidth)

        await page.evaluate(() => window.scrollTo(0, 0))
        expect(await findOverlaps(page), 'overlapping text or controls').toEqual([])

        const missingAlt = await page.locator('img:not([alt])').count()
        expect(missingAlt, 'images without alt').toBe(0)
      })
    }
  }
}

test('keyboard reaches every control with a visible focus ring', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/id/', { waitUntil: 'networkidle' })
  const total = await page.evaluate(() => {
    const els = [...document.querySelectorAll<HTMLElement>('a[href], button')].filter((el) => el.checkVisibility())
    els.forEach((el, i) => (el.dataset.tabId = String(i)))
    return els.length
  })
  const seen = new Set<string>()
  for (let i = 0; i < total + 5; i++) {
    await page.keyboard.press('Tab')
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null
      if (!el || el === document.body) return null
      const style = getComputedStyle(el)
      return { key: el.dataset.tabId ?? el.outerHTML.slice(0, 120), outline: style.outlineStyle !== 'none' && style.outlineWidth !== '0px' }
    })
    if (!info) continue
    expect(info.outline, `focus ring on ${info.key}`).toBe(true)
    seen.add(info.key)
  }
  expect(seen.size).toBeGreaterThanOrEqual(total)
})

test('gallery lightbox works from the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/id/#galeri', { waitUntil: 'networkidle' })
  const tile = page.locator('#galeri li button').first()
  await tile.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('1 dari 12')
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toContainText('2 dari 12')
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('ArrowLeft')
  await expect(dialog).toContainText('12 dari 12')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(tile).toBeFocused()
})

test('stories archive paginates 20 per page', async ({ page }) => {
  await page.goto('/id/cerita', { waitUntil: 'networkidle' })
  await expect(page.locator('main ul > li article')).toHaveCount(20)
  await page.getByRole('link', { name: 'Halaman 3' }).click()
  await expect(page).toHaveURL(/page=3/)
  await expect(page.locator('main ul > li article')).toHaveCount(5)
  await page.goto('/id/cerita?page=99', { waitUntil: 'networkidle' })
  await expect(page.getByRole('link', { name: 'Halaman 3' })).toHaveAttribute('aria-current', 'page')
})
