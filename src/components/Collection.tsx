import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../content'
import { useContent, useLang } from '../lib/i18n'
import { useProductFilter } from '../lib/products'
import { useMediaQuery } from '../lib/useMediaQuery'
import FilterPills from './FilterPills'
import { ArrowRight } from './Icons'
import Ornament from './Ornament'
import ProductCard from './ProductCard'

export default function Collection() {
  const t = useContent()
  const lang = useLang()
  const { filter, setFilter, visible } = useProductFilter(getProducts())
  const track = useRef<HTMLUListElement>(null)
  const desktop = useMediaQuery('(min-width: 1024px)')
  const tablet = useMediaQuery('(min-width: 640px)')
  const perView = desktop ? 4 : tablet ? 2 : 1
  const showArrow = visible.length > perView

  useEffect(() => {
    track.current?.scrollTo({ left: 0 })
  }, [filter])

  function next() {
    const el = track.current
    if (!el) return
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    // Step to the next card edge (not by clientWidth, which ignores the gap and leaves cards off grid).
    const items = [...el.children] as HTMLElement[]
    const origin = items[0].offsetLeft
    const target = items.find((li) => li.offsetLeft - origin > el.scrollLeft + el.clientWidth - 8)
    const left = atEnd || !target ? 0 : Math.min(target.offsetLeft - origin, el.scrollWidth - el.clientWidth)
    el.scrollTo({ left, behavior: 'smooth' })
  }

  return (
    <section id="koleksi" aria-labelledby="koleksi-title" className="section relative overflow-hidden border-t border-ink/[0.06] bg-ivory">
      <Ornament name="collection-right" />
      <Ornament name="collection-bottom-left" />
      <div className="container-site relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="koleksi-title" className="h2 ">
              {t.collection.h2}
            </h2>
            <p className="lead mt-5">{t.collection.desc}</p>
          </div>
          <FilterPills value={filter} onChange={setFilter} controls="koleksi-track" />
        </div>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5 xl:mt-12">
          {visible.length === 0 ? (
            <p className="py-10 text-muted">{t.collection.empty}</p>
          ) : (
            <ul
              id="koleksi-track"
              ref={track}
              aria-live="polite"
              className="flex min-w-0 flex-1 snap-x snap-mandatory -mx-4 -my-8 scroll-px-4 gap-4 overflow-x-auto scroll-smooth px-4 py-8 [scrollbar-width:none] xl:gap-6"
            >
              {visible.map((p) => (
                <li
                  key={p.id}
                  className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-4.5rem)/4)]"
                >
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          )}
          {/* The arrow's slot is kept when it is hidden so the cards keep the same width. */}
          {showArrow ? (
            <button
              type="button"
              onClick={next}
              aria-controls="koleksi-track"
              aria-label={t.common.next}
              className="inline-flex size-12 shrink-0 items-center justify-center self-end rounded-full bg-bronze text-paper shadow-md hover:bg-ink lg:self-center"
            >
              <ArrowRight className="size-5" />
            </button>
          ) : (
            <span aria-hidden="true" className="hidden size-12 shrink-0 lg:block" />
          )}
        </div>

        <div className="mt-10 flex justify-center xl:mt-12">
          <Link
            to={`/${lang}/product`}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-line/60 bg-paper px-8 text-sm font-semibold text-ink hover:border-forest hover:bg-forest hover:text-paper sm:min-w-64 lg:min-h-14 lg:text-base"
          >
            {t.collection.all}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
