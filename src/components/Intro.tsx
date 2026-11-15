import { Link } from 'react-router-dom'
import { useContent, useLang } from '../lib/i18n'
import { img, SIZES } from '../lib/images'
import { ArrowRight, Bag, Users } from './Icons'

export default function Intro() {
  const t = useContent()
  const lang = useLang()
  const cards = [
    { ...t.intro.cards[0], icon: Bag, img: img('bg-002', SIZES.half), alt: t.alt.intro1, to: `/${lang}/#koleksi` },
    { ...t.intro.cards[1], icon: Users, img: img('bg-003', SIZES.half), alt: t.alt.intro2, to: `/${lang}/#paket-wisata` },
  ]
  return (
    <section aria-label={`${cards[0].title}, ${cards[1].title}`} className="bg-ivory pt-4 pb-14 sm:pb-16 lg:pt-6 xl:pb-20">
      <div className="container-site grid gap-6 md:grid-cols-2 xl:gap-8">
        {cards.map(({ title, body, link, icon: Icon, img: photo, alt, to }) => (
          <article
            key={title}
            className="card-surface grid shadow-none overflow-hidden sm:grid-cols-[42%_minmax(0,1fr)] md:grid-cols-1 xl:grid-cols-[44%_minmax(0,1fr)]"
          >
            <img {...photo} alt={alt} loading="lazy" className="aspect-[4/3] size-full object-cover sm:aspect-auto md:aspect-[16/9] xl:aspect-auto" />
            <div className="flex flex-col justify-center p-6 xl:p-9">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-forest text-paper">
                <Icon className="size-5" />
              </span>
              <h2 className="h3-card mt-5 text-2xl xl:text-[1.75rem]">{title}</h2>
              <p className="body-sm mt-3">{body}</p>
              <Link
                to={to}
                className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line/60 bg-paper px-5 text-sm font-semibold text-ink hover:border-forest hover:bg-forest hover:text-paper"
              >
                {link}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
