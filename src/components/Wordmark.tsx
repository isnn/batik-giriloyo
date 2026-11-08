import { useContent } from '../lib/i18n'

/** Text placeholder for the logo until the original vector arrives. */
export default function Wordmark({ inverse = false }: { inverse?: boolean }) {
  const t = useContent()
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 32 32" className="size-10 shrink-0 sm:size-11" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill={inverse ? '#fcfbf8' : '#033c28'} />
        <g fill="none" stroke={inverse ? '#033c28' : '#e9aa32'} strokeWidth="1.8">
          <circle cx="16" cy="10.5" r="5.5" />
          <circle cx="16" cy="21.5" r="5.5" />
          <circle cx="10.5" cy="16" r="5.5" />
          <circle cx="21.5" cy="16" r="5.5" />
        </g>
      </svg>
      <span className="flex flex-col leading-tight">
        <span className={`font-serif text-xl font-semibold sm:text-2xl ${inverse ? 'text-paper' : 'text-ink'}`}>
          Batik Giriloyo
        </span>
        <span
          className={`text-[0.625rem] font-semibold tracking-[0.16em] uppercase ${inverse ? 'text-paper/80' : 'text-muted'}`}
        >
          {t.footer.tagline}
        </span>
      </span>
    </span>
  )
}
