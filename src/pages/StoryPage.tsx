import { Link, Navigate, useParams } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { ChevronLeft } from '../components/Icons'
import Seo from '../components/Seo'
import { getStories } from '../content'
import { formatDate } from '../lib/dates'
import { useContent, useLang } from '../lib/i18n'
import { img } from '../lib/images'

export default function StoryPage() {
  const t = useContent()
  const lang = useLang()
  const { slug } = useParams()
  const stories = getStories(lang)
  const index = stories.findIndex((s) => s.slug === slug)
  if (index < 0) return <Navigate to={`/${lang}/cerita`} replace />
  const story = stories[index]
  // Archive is newest first: "previous" is the older neighbour, "next" the newer one.
  const older = stories[index + 1]
  const newer = stories[index - 1]
  return (
    <>
      <Seo title={`${story.title} | Batik Giriloyo`} description={story.excerpt} path={`/cerita/${story.slug}`} />
      <Header active="more" />
      <main className="bg-ivory">
        <article className="container-site max-w-3xl py-10 lg:py-16">
          <Link to={`/${lang}/cerita`} className="flex min-h-11 w-fit items-center gap-2 text-sm font-bold hover:underline">
            <ChevronLeft className="size-4" />
            {t.stories.back}
          </Link>
          <p className="eyebrow mt-6">
            <time dateTime={story.date}>{formatDate(story.date, lang)}</time>
          </p>
          <h1 className="mt-3 text-3xl leading-tight font-semibold text-balance sm:text-4xl lg:text-5xl">{story.title}</h1>
          <p className="lead mt-5">{story.excerpt}</p>
          <img
            {...img(story.image, '(min-width: 768px) 48rem, 100vw')}
            alt={story.alt}
            fetchPriority="high"
            className="mt-8 aspect-[16/10] w-full rounded-2xl object-cover"
          />
          <div className="mt-8 flex flex-col gap-5 text-[1.0625rem] leading-[1.8] text-ink/90">
            {story.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          {story.bodyDummy && <p className="mt-8 rounded-lg bg-sand px-4 py-3 text-sm text-muted">{t.stories.sample}</p>}

          <nav aria-label={t.pagination.label} className="mt-12 grid gap-4 border-t border-line/40 pt-8 sm:grid-cols-2">
            {older ? (
              <Link to={`/${lang}/cerita/${older.slug}`} className="card-surface flex flex-col gap-1 p-5 hover:ring-forest/40">
                <span className="text-xs font-bold tracking-[0.08em] text-ochre-dark uppercase">{t.stories.prev}</span>
                <span className="font-serif font-semibold">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link to={`/${lang}/cerita/${newer.slug}`} className="card-surface flex flex-col gap-1 p-5 text-right hover:ring-forest/40">
                <span className="text-xs font-bold tracking-[0.08em] text-ochre-dark uppercase">{t.stories.next}</span>
                <span className="font-serif font-semibold">{newer.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <section aria-labelledby="story-cta" className="bg-forest-deep text-paper">
          <div className="container-site flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-16">
            <div className="max-w-xl">
              <h2 id="story-cta" className="h2 text-[1.75rem] sm:text-[2.25rem] xl:text-[2.5rem]">
                {t.stories.ctaTitle}
              </h2>
              <p className="lead mt-3 text-paper/85">{t.stories.ctaBody}</p>
            </div>
            <ButtonLink to={`/${lang}/paket-wisata`} variant="ochre">
              {t.stories.ctaButton}
            </ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
