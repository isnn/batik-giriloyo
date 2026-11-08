import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getConfig } from '../content'
import { useContent, useLang } from '../lib/i18n'
import { Clock, Close, Menu, Pin, WhatsApp } from './Icons'
import LanguageSwitch from './LanguageSwitch'
import MoreMenu from './MoreMenu'
import { moreItems, navItems, type NavKey } from './navItems'
import Wordmark from './Wordmark'

export default function Header({ active }: { active?: NavKey }) {
  const t = useContent()
  const lang = useLang()
  const config = getConfig()
  const [open, setOpen] = useState(false)
  const items = navItems(lang, t)
  const more = moreItems(lang, t)
  const waHref = `${config.phones[0].waUrl}?text=${encodeURIComponent(t.common.waGeneral)}`
  const utility = [
    { icon: Clock, text: config.hours[lang], className: 'flex' },
    { icon: Pin, text: config.address, className: 'hidden lg:flex' },
    { icon: WhatsApp, text: `WA ${config.phones[0].display}`, href: config.phones[0].waUrl, className: 'hidden lg:flex' },
  ]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-forest text-paper">
        <div className="container-site flex min-h-10 items-center justify-between gap-4 text-xs lg:text-[0.8125rem]">
          <ul className="flex min-w-0 items-center gap-6 xl:gap-10">
            {utility.map(({ icon: Icon, text, href, className }, i) => (
              <Fragment key={text}>
                {i > 0 && <li aria-hidden="true" className="hidden h-4 w-px bg-paper/30 lg:block" />}
                <li className={`${className} min-w-0 items-center gap-2.5`}>
                  <Icon className="size-[1.125rem] shrink-0 text-ochre" />
                  {href ? (
                    <a href={href} className="hover:underline">{text}</a>
                  ) : (
                    <span className="truncate">{text}</span>
                  )}
                </li>
              </Fragment>
            ))}
          </ul>
          <LanguageSwitch />
        </div>
      </div>

      <div className="border-b border-ivory-alt bg-paper/95 backdrop-blur">
        <div className="container-site flex h-16 items-center justify-between gap-4 xl:h-[5.5rem]">
          <Link to={`/${lang}/`} className="rounded" aria-label={`Batik Giriloyo, ${t.nav.home}`}>
            <Wordmark />
          </Link>

          <nav aria-label={t.common.mainNav} className="hidden xl:block">
            <ul className="flex items-center gap-8 text-base font-semibold whitespace-nowrap 2xl:gap-10">
              {items.map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.to}
                    aria-current={item.key === active ? 'true' : undefined}
                    className={`inline-flex min-h-11 items-center border-b-2 ${
                      item.key === active ? 'border-ochre' : 'border-transparent hover:border-line'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <MoreMenu label={t.nav.more} items={more} active={active === 'more'} />
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[3.25rem] items-center gap-2.5 rounded-lg bg-forest px-6 text-base font-semibold text-paper shadow-sm hover:bg-forest-deep xl:inline-flex"
            >
              {t.nav.cta}
              <WhatsApp className="size-5 text-ochre" />
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-md text-ink xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.common.closeMenu : t.common.menu}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <Close className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        <nav id="mobile-menu" aria-label={t.common.mainNav} hidden={!open} className="border-t border-ivory-alt xl:hidden">
          <ul className="container-site flex flex-col py-3 text-base font-semibold">
            {items.map((item) => (
              <li key={item.key}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={item.key === active ? 'true' : undefined}
                  className={`flex min-h-12 items-center ${item.key === active ? 'text-ochre-dark' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li role="presentation" className="mt-1 border-t border-ivory-alt pt-3 text-xs font-bold tracking-[0.2em] text-muted uppercase">
              {t.nav.more}
            </li>
            {more.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={() => setOpen(false)} className="flex min-h-12 items-center">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-forest px-5 text-paper hover:bg-forest-deep"
              >
                {t.nav.cta}
                <WhatsApp className="size-5 text-ochre" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
