import { Link } from 'react-router-dom'
import { getStories } from '../content'
import { useContent, useLang } from '../lib/i18n'
import { ArrowRight } from './Icons'
import Ornament from './Ornament'
import StoryCard from './StoryCard'

export default function Stories() {
  const t = useContent()
  const lang = useLang()
  const featured = getStories(lang).filter((s) => s.featured).slice(0, 3)
  return (
    <section id="cerita" aria-labelledby="cerita-title" className="section relative overflow-hidden border-t border-ink/[0.06] bg-ivory">
      <Ornament name="stories-left" />
      <div className="container-site relative">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="cerita-title" className="h2 ">
              {t.stories.h2}
            </h2>
          </div>
          <Link to={`/${lang}/cerita`} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline xl:text-base">
            {t.stories.all}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:mt-12 xl:gap-6">
          {featured.map((story) => (
            <li key={story.slug}>
              <StoryCard story={story} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
