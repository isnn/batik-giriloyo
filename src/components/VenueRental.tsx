import { useContent, useLang } from '../lib/i18n'
import { img } from '../lib/images'
import { HIGHLIGHTS, FACILITY_ICONS } from '../lib/venue'
import { waLink } from '../lib/whatsapp'
import ButtonLink from './ButtonLink'

/** Home teaser for hiring the joglo for events; contact goes straight to the PIC on WhatsApp. */
export default function VenueRental() {
  const t = useContent()
  const lang = useLang()
  return (
    <section id="fasilitas" aria-labelledby="fasilitas-title" className="relative overflow-hidden bg-forest text-paper">
      <div className="container-site grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
        <div>
          <h2 id="fasilitas-title" className="h2">
            {t.venue.h2}
          </h2>
          <p className="lead mt-5 max-w-xl text-paper/85">{t.venue.body}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {t.venue.chips.map((chip) => (
              <li key={chip} className="rounded-full border border-paper/30 px-4 py-1.5 text-sm">
                {chip}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={waLink(t.common.waVenue)} variant="ochre">
              {t.venue.cta}
            </ButtonLink>
            <ButtonLink to={`/${lang}/fasilitas`} variant="ghost">
              {t.venue.more}
            </ButtonLink>
          </div>
        </div>
        <div className="grid grid-cols-[3fr_2fr] gap-3">
          <img
            {...img('bg-016', '(min-width: 1024px) 30vw, 60vw')}
            alt={t.alt.visit}
            loading="lazy"
            className="row-span-2 aspect-[3/4] size-full rounded-2xl object-cover lg:aspect-auto"
          />
          <img {...img('venue-gedung', '(min-width: 1024px) 20vw, 40vw')} alt={t.venue.facilities[1].name} loading="lazy" className="aspect-square size-full rounded-2xl object-cover" />
          <img {...img('venue-parkir', '(min-width: 1024px) 20vw, 40vw')} alt={t.venue.facilities[3].name} loading="lazy" className="aspect-square size-full rounded-2xl object-cover" />
        </div>
        <div className="lg:col-span-2">
          <h3 className="eyebrow text-ochre">{t.venue.highlightsTitle}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {HIGHLIGHTS.map((i) => {
              const Icon = FACILITY_ICONS[i]
              return (
                <li key={i} className="flex items-center gap-3 rounded-2xl border border-paper/20 px-4 py-3">
                  <Icon className="size-6 shrink-0 text-ochre" />
                  <span className="text-sm font-semibold">{t.venue.facilities[i].name}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
