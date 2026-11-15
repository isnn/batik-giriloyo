import { Link } from 'react-router-dom'
import { useContent, useLang } from '../lib/i18n'
import { img, SIZES, srcSet } from '../lib/images'
import ButtonLink from './ButtonLink'
import { ArrowRight, Clock, Pin, Users } from './Icons'
import Ornament from './Ornament'

export default function Hero() {
  const t = useContent()
  const lang = useLang()
  const facts = [
    { icon: Clock, text: t.hero.fact1 },
    { icon: Pin, text: t.hero.fact2 },
    { icon: Users, text: t.hero.fact3 },
  ]
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-gradient-to-b from-paper from-60% to-ivory">
      <div className="relative lg:fade-photo-hero lg:absolute lg:inset-y-0 lg:right-0 lg:left-[40%]">
        <picture>
          <source media="(min-width: 1024px)" srcSet={srcSet('bg-017')} sizes="60vw" />
          <img
            {...img('bg-001', SIZES.full)}
            alt={t.alt.hero}
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover object-[65%_center] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:object-[30%_center]"
          />
        </picture>
      </div>
      <Ornament name="hero-left" />

      <div className="container-site relative py-12 lg:py-20 xl:py-24">
        <div className="lg:max-w-[50%] xl:pl-12">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-5 text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.025em] sm:text-5xl lg:max-w-[34.5rem] xl:text-[3.75rem]"
          >
            {t.hero.h1}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-[1.7] text-muted lg:text-lg xl:text-[1.1875rem]">
            {t.hero.body}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6 xl:mt-11">
            <ButtonLink to={`/${lang}/#koleksi`} arrow={false} className="sm:min-w-56">
              {t.hero.cta1}
            </ButtonLink>
            <Link
              to={`/${lang}/#paket-wisata`}
              className="group inline-flex min-h-12 items-center justify-center gap-3 self-center rounded-full px-2 text-sm font-bold text-ink sm:justify-start lg:min-h-14 lg:text-base"
            >
              {t.hero.cta2}
              <span className="inline-flex size-10 items-center justify-center rounded-full text-forest transition-colors group-hover:bg-forest group-hover:text-paper lg:size-11">
                <ArrowRight className="size-4" />
              </span>
            </Link>
          </div>
          <ul className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-8 lg:flex-col lg:gap-3 xl:mt-12 xl:flex-row xl:gap-8">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-muted sm:max-w-[13rem] lg:max-w-none xl:max-w-[13rem] xl:text-[0.9375rem]">
                <Icon className="size-8 shrink-0 text-ochre-dark xl:size-10" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
