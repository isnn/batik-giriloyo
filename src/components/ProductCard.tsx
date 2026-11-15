import type { Product } from '../content'
import { useContent } from '../lib/i18n'
import { img, SIZES } from '../lib/images'
import { fill } from '../lib/lang'
import { formatPrice } from '../lib/products'
import { waLink } from '../lib/whatsapp'
import { WhatsApp } from './Icons'
import { TAG_ICONS } from './tagIcons'

/** `priority`: the card is in the first screen, so load its photo at once. */
export default function ProductCard({
  product,
  priority = false,
  headingLevel = 3,
}: {
  product: Product
  priority?: boolean
  headingLevel?: 2 | 3
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const t = useContent()
  const name = fill(t.collection.motif, { name: product.name })
  const message = fill(t.common.waProduct, { name: product.name })
  const waHref = waLink(message)
  const tag = product.tags[0]
  const TagIcon = TAG_ICONS[tag]
  return (
    <article className="card-surface flex h-full flex-col overflow-hidden">
      <div className="relative">
        <img
          {...img(product.image, SIZES.quarter)}
          alt={fill(t.alt.product, { name: product.name })}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className="aspect-[5/3] w-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 -bottom-5 inline-flex size-11 items-center justify-center rounded-full bg-card text-ochre-dark shadow-sm ring-4 ring-card/60"
        >
          <TagIcon className="size-6" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-5 pt-6 pb-5">
        <p className="text-[0.6875rem] font-bold tracking-[0.14em] text-muted">
          {t.collection.badge[tag]}
        </p>
        <Heading className="h3-card mt-2 truncate">{name}</Heading>
        <p className="mt-1 text-sm text-muted">{t.collection.meta}</p>
        <p className="mt-3 text-base font-bold tabular-nums">{formatPrice(product.price)}</p>
        <div className="mt-auto pt-5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.collection.ask}: ${name}`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-forest px-4 text-sm font-bold text-paper hover:bg-forest-deep xl:text-[0.9375rem]"
          >
            {t.collection.ask}
            <WhatsApp className="size-4" />
          </a>
        </div>
      </div>
    </article>
  )
}
