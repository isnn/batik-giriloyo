import { Link } from 'react-router-dom'
import { useContent, useLang } from '../lib/i18n'
import { fill } from '../lib/lang'
import { moreItems, navItems, type NavKey } from './navItems'
import MoreMenu from './MoreMenu'
import Wordmark from './Wordmark'

const YEAR = new Date().getFullYear()
const CREDIT_URL = 'https://hokya.dev'

function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 21s-7.5-4.6-9.6-9.2C1 8.6 3 5 6.6 5c2 0 3.4 1.1 5.4 3 2-1.9 3.4-3 5.4-3C21 5 23 8.6 21.6 11.8 19.5 16.4 12 21 12 21z" />
    </svg>
  )
}

export default function Footer({ active }: { active?: NavKey }) {
  const t = useContent()
  const lang = useLang()
  const [owner, org] = fill(t.footer.copy, { year: YEAR }).split(' / ')
  return (
    <footer className="border-t border-gold/25 bg-forest-footer text-paper">
      <div className="container-site flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:py-10">
        <Link to={`/${lang}/`} className="shrink-0 self-start rounded">
          <Wordmark inverse />
          <span className="sr-only">, {t.nav.home}</span>
        </Link>
        <nav aria-label={t.common.footerNav}>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm xl:gap-x-8 xl:text-[0.9375rem]">
            {navItems(lang, t).map((item) => (
              <li key={item.key}>
                <Link
                  to={item.to}
                  aria-current={item.key === active ? 'true' : undefined}
                  className={`inline-flex min-h-11 items-center border-b-2 ${
                    item.key === active ? 'border-ochre' : 'border-transparent hover:border-paper/50'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <MoreMenu label={t.nav.more} items={moreItems(lang, t)} active={active === 'more'} placement="up" />
          </ul>
        </nav>
        <div className="text-xs text-paper/80 lg:text-right xl:text-sm">
          <p>
            {owner}
            <br />
            {org}
          </p>
          <p className="mt-2">
            {t.footer.creditBefore}{' '}
            <Heart className="inline size-3.5 -translate-y-px text-ochre" />
            <span className="sr-only">{t.footer.creditLove}</span> {t.footer.creditBy}{' '}
            <a href={CREDIT_URL} className="font-semibold text-paper underline-offset-4 hover:underline">
              hokya.dev
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
