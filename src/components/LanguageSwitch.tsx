import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LANGS } from '../content'
import { useContent, useLang } from '../lib/i18n'
import { readingPosition, swapLangPath, writeLangCookie } from '../lib/lang'

export default function LanguageSwitch() {
  const lang = useLang()
  const t = useContent()
  const navigate = useNavigate()
  const { pathname, search, hash } = useLocation()
  return (
    <nav aria-label={t.common.language} className="flex items-center text-xs font-semibold">
      {LANGS.map((l, i) => {
        const to = swapLangPath(pathname, l) + search + hash
        return (
          <span key={l} className="flex items-center">
            {i > 0 && <span aria-hidden="true" className="px-0.5 opacity-60">|</span>}
            <Link
              to={to}
              onClick={(e) => {
                e.preventDefault()
                writeLangCookie(l)
                if (l !== lang) navigate(to, { state: { reading: readingPosition() } })
              }}
              aria-current={l === lang ? 'true' : undefined}
              lang={l}
              className={`inline-flex min-h-11 min-w-9 items-center justify-center rounded uppercase ${
                l === lang ? 'text-paper underline underline-offset-4' : 'text-paper/70 hover:text-paper'
              }`}
            >
              {l}
            </Link>
          </span>
        )
      })}
    </nav>
  )
}
