import { Link } from 'react-router-dom'
import { useContent } from '../lib/i18n'
import { fill } from '../lib/lang'
import { pageList } from '../lib/pagination'
import { ChevronLeft, ChevronRight } from './Icons'

interface Props {
  page: number
  pages: number
  /** Link target for a page number, e.g. (n) => `?page=${n}`. */
  href: (page: number) => string
}

const base = 'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-bold'

/** Numbered page links; real links so every page has a shareable URL. Hidden when there is one page. */
export default function Pagination({ page, pages, href }: Props) {
  const t = useContent()
  if (pages <= 1) return null
  const step = (target: number, label: string, icon: React.ReactNode, side: 'prev' | 'next') => {
    const enabled = target >= 1 && target <= pages
    const content = side === 'prev' ? <>{icon}<span className="max-sm:sr-only">{label}</span></> : <><span className="max-sm:sr-only">{label}</span>{icon}</>
    return enabled ? (
      <Link to={href(target)} rel={side} aria-label={label} className={`${base} gap-1.5 border border-line/70 hover:border-forest hover:bg-forest hover:text-paper`}>
        {content}
      </Link>
    ) : (
      <span aria-hidden="true" className={`${base} gap-1.5 border border-line/30 text-muted/60`}>
        {content}
      </span>
    )
  }
  return (
    <nav aria-label={t.pagination.label} className="mt-12 flex items-center justify-center gap-2">
      {step(page - 1, t.pagination.prev, <ChevronLeft className="size-4" />, 'prev')}
      <ul className="flex items-center gap-1">
        {pageList(page, pages).map((n, i) =>
          n === null ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-muted">
              …
            </li>
          ) : (
            <li key={n}>
              <Link
                to={href(n)}
                aria-label={fill(t.pagination.page, { n })}
                aria-current={n === page ? 'page' : undefined}
                className={`${base} ${n === page ? 'bg-forest text-paper' : 'hover:bg-sand'}`}
              >
                {n}
              </Link>
            </li>
          ),
        )}
      </ul>
      {step(page + 1, t.pagination.next, <ChevronRight className="size-4" />, 'next')}
    </nav>
  )
}
