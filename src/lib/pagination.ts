export const PAGE_SIZE = 20

export interface Page<T> {
  items: T[]
  /** 1-based page actually shown, after clamping. */
  page: number
  pages: number
  /** 1-based index of the first and last item shown; 0 when empty. */
  from: number
  to: number
  total: number
}

/** Slice one page out of a list. Out-of-range or invalid pages clamp to the nearest real page. */
export function paginate<T>(items: T[], page: number, size = PAGE_SIZE): Page<T> {
  const total = items.length
  const pages = Math.max(1, Math.ceil(total / size))
  const current = Math.min(pages, Math.max(1, Number.isFinite(page) ? Math.trunc(page) : 1))
  const start = (current - 1) * size
  const shown = items.slice(start, start + size)
  return { items: shown, page: current, pages, from: shown.length ? start + 1 : 0, to: start + shown.length, total }
}

/** Page numbers to render, with null for a gap: 1 … 4 5 6 … 12. */
export function pageList(page: number, pages: number): (number | null)[] {
  const keep = new Set([1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages))
  const sorted = [...keep].sort((a, b) => a - b)
  const out: (number | null)[] = []
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) out.push(n - sorted[i - 1] === 2 ? n - 1 : null)
    out.push(n)
  })
  return out
}
