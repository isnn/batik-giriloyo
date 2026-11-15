import { Link } from 'react-router-dom'
import type { Story } from '../content'
import { formatDate } from '../lib/dates'
import { useContent, useLang } from '../lib/i18n'
import { img } from '../lib/images'
import { ArrowRight } from './Icons'

/** Story teaser: photo, date, title, two-line excerpt. The whole card is one link. */
/** `priority`: the card is in the first screen, so load its photo at once (it is the page's largest paint). */
export default function StoryCard({
  story,
  headingLevel = 3,
  priority = false,
}: {
  story: Story
  headingLevel?: 2 | 3
  priority?: boolean
}) {
  const t = useContent()
  const lang = useLang()
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className="group relative grid h-full grid-cols-[40%_minmax(0,1fr)] gap-5">
      <img
        {...img(story.image, '(min-width: 1024px) 15vw, 40vw')}
        alt={story.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        className="aspect-[4/5] w-full rounded-xl object-cover"
      />
      <div className="flex min-w-0 flex-col">
        <p className="text-xs font-semibold tracking-[0.08em] text-ochre-dark uppercase">
          <time dateTime={story.date}>{formatDate(story.date, lang)}</time>
        </p>
        <Heading className="h3-card mt-2 text-lg xl:text-[1.1875rem]">
          <Link
            to={`/${lang}/cerita/${story.slug}`}
            className="after:absolute after:inset-0 after:rounded-xl group-hover:underline"
          >
            {story.title}
          </Link>
        </Heading>
        <p className="body-sm mt-2 line-clamp-2">{story.excerpt}</p>
        <div className="mt-auto flex justify-end pt-3">
          <span
            aria-hidden="true"
            title={t.common.readStory}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line/70 text-ink group-hover:border-forest group-hover:bg-forest group-hover:text-paper"
          >
            <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </article>
  )
}
