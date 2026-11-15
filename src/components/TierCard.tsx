import { useId, useState } from 'react'
import type { TourTier } from '../content'
import { useContent } from '../lib/i18n'
import { img, SIZES } from '../lib/images'
import { fill } from '../lib/lang'
import { formatPrice } from '../lib/products'
import { GROUP_BLOCK, groupPrice } from '../lib/tours'
import { waLink } from '../lib/whatsapp'
import ButtonLink from './ButtonLink'
import { Users } from './Icons'

/** One tour package: photo, price, who it suits, what is included, and a WhatsApp booking link. */
export default function TierCard({ tier }: { tier: TourTier }) {
  const t = useContent()
  const isGroup = tier.id === 'rombongan'
  const [people, setPeople] = useState(GROUP_BLOCK)
  const inputId = useId()
  const estimate = groupPrice(people)
  return (
    <article className="card-surface flex h-full flex-col overflow-hidden">
      <img {...img(tier.image, SIZES.third)} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="h3-card text-[1.375rem]">{tier.name}</h3>
        <p className="mt-3 font-serif text-2xl font-semibold text-forest">
          {tier.price === null ? t.tourPage.onRequest : formatPrice(tier.price)}
        </p>
        <p className="text-sm text-muted">{tier.unit}</p>
        <p className="mt-4 flex items-center gap-2 text-sm font-semibold">
          <Users className="size-5 shrink-0 text-ochre-dark" />
          {tier.capacity}
        </p>
        <p className="body-sm mt-3">{tier.audience}</p>
        <ul className="mt-4 flex flex-col gap-2 text-sm">
          {tier.includes.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ochre" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {isGroup && tier.price !== null && (
          <div className="mt-5 rounded-xl bg-sand/70 p-4">
            <label htmlFor={inputId} className="text-sm font-semibold">
              {t.tourPage.estimateLabel}
            </label>
            <input
              id={inputId}
              type="number"
              inputMode="numeric"
              min={1}
              max={500}
              value={people}
              onChange={(e) => setPeople(Math.min(500, Math.max(1, Number(e.target.value) || 1)))}
              className="mt-2 block min-h-11 w-28 rounded-lg border border-line bg-paper px-3 text-base"
            />
            <output htmlFor={inputId} aria-live="polite" className="mt-2 block text-sm">
              {fill(t.tourPage.estimate, {
                people,
                total: formatPrice(estimate.total),
                each: formatPrice(estimate.each),
              })}
            </output>
          </div>
        )}
        <div className="mt-auto pt-6">
          <ButtonLink href={waLink(fill(t.common.waTier, { name: tier.name }))} className="w-full">
            {t.tourPage.ask}
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}
