import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from './Icons'

const variants = {
  primary: 'bg-forest text-paper shadow-sm hover:bg-forest-deep',
  outline: 'border-2 border-line/70 bg-paper/70 text-ink hover:border-ink',
  ochre: 'bg-gradient-to-b from-[#f0b844] to-ochre text-ink shadow-sm hover:to-[#d9981f]',
  /** Outline for dark green backgrounds. */
  ghost: 'border-2 border-paper/50 text-paper hover:border-paper hover:bg-paper/10',
}

interface Props {
  to?: string
  href?: string
  variant?: keyof typeof variants
  className?: string
  /** Trailing arrow; on by default. */
  arrow?: boolean
  children: ReactNode
}

/** Shared CTA: internal `to` uses the router, `href` opens external links in a new tab. */
export default function ButtonLink({ to, href, variant = 'primary', className = '', arrow = true, children }: Props) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-7 text-sm font-bold text-center lg:min-h-14 lg:text-base ${variants[variant]} ${className}`
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 shrink-0" />}
    </>
  )
  if (to) return <Link to={to} className={cls}>{content}</Link>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {content}
    </a>
  )
}
