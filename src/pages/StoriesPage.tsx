import { useSearchParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Pagination from '../components/Pagination'
import Seo from '../components/Seo'
import StoryCard from '../components/StoryCard'
import { getStories } from '../content'
import { useContent, useLang } from '../lib/i18n'
import { fill } from '../lib/lang'
import { paginate } from '../lib/pagination'

export default function StoriesPage() {
  const t = useContent()
  const lang = useLang()
  const [params] = useSearchParams()
  const current = paginate(getStories(lang), Number(params.get('page') ?? 1))
  const path = current.page > 1 ? `/cerita?page=${current.page}` : '/cerita'
  return (
    <>
      <Seo title={t.meta.storiesTitle} description={t.meta.storiesDesc} path={path} />
      <Header active="more" />
      <main className="bg-ivory py-12 lg:py-16">
        <div className="container-site">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">{t.stories.h2}</h1>
            <p className="lead mt-4">{t.stories.archiveDesc}</p>
          </div>
          <p className="mt-8 text-sm text-muted" aria-live="polite">
            {fill(t.pagination.summary, { from: current.from, to: current.to, total: current.total })}
          </p>
          <ul className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {current.items.map((story, i) => (
              <li key={story.slug}>
                <StoryCard story={story} headingLevel={2} priority={i < 3} />
              </li>
            ))}
          </ul>
          <Pagination page={current.page} pages={current.pages} href={(n) => (n > 1 ? `?page=${n}` : '.')} />
        </div>
      </main>
      <Footer />
    </>
  )
}
