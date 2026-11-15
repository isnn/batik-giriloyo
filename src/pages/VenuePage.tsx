import ButtonLink from '../components/ButtonLink'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { Phone } from '../components/Icons'
import Seo from '../components/Seo'
import { getConfig } from '../content'
import { useContent } from '../lib/i18n'
import { img, SIZES } from '../lib/images'
import { EVENT_IMAGES, FACILITY_ICONS, VENUE_PHOTOS } from '../lib/venue'
import { waLink } from '../lib/whatsapp'

export default function VenuePage() {
  const t = useContent()
  const phone = getConfig().phones[0]
  const wa = waLink(t.common.waVenue)
  return (
    <>
      <Seo title={t.meta.venueTitle} description={t.meta.venueDesc} path="/fasilitas" />
      <Header active="more" />
      <main className="bg-ivory">
        <section className="relative overflow-hidden bg-forest-deep text-paper">
          <img {...img('venue-joglo', SIZES.full)} alt={t.alt.visit} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_44_32/0.95)_0%,rgb(7_44_32/0.82)_50%,rgb(7_44_32/0.4)_100%)]" />
          <div className="container-site relative py-16 lg:py-28">
            <h1 className="max-w-3xl text-[2.25rem] leading-[1.08] font-semibold sm:text-5xl xl:text-[3.5rem]">{t.venue.h1}</h1>
            <p className="lead mt-5 max-w-xl text-paper/85">{t.venue.desc}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={wa} variant="ochre">
                {t.venue.cta}
              </ButtonLink>
              <a
                href={`tel:${phone.tel}`}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border-2 border-paper/50 px-7 text-sm font-bold hover:border-paper hover:bg-paper/10 lg:min-h-14 lg:text-base"
              >
                <Phone className="size-5" />
                {t.venue.call}: {phone.display}
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="facilities-title" className="section container-site">
          <div>
            <h2 id="facilities-title" className="h2">
              {t.venue.facilitiesTitle}
            </h2>
            <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {t.venue.facilities.map((facility, i) => {
                const Icon = FACILITY_ICONS[i]
                return (
                  <li key={facility.name} className="flex gap-4">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-forest text-ochre">
                      <Icon className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-semibold">{facility.name}</h3>
                      <p className="body-sm mt-1">{facility.body}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="photos-title" className="border-y border-ink/[0.06] bg-paper">
          <div className="section container-site">
            <div className="grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:grid-cols-4">
              <div className="col-span-2 flex flex-col justify-center pb-2 lg:pr-6">
                <h2 id="photos-title" className="h2 text-[1.75rem] sm:text-[2.25rem] xl:text-[2.5rem]">
                  {t.venue.photosTitle}
                </h2>
                <p className="lead mt-3 max-w-md">{t.venue.photosDesc}</p>
              </div>
              {VENUE_PHOTOS.map(({ facility, image: photo, className }) => {
                const name = t.venue.facilities[facility].name
                const Icon = FACILITY_ICONS[facility]
                return (
                  <figure
                    key={facility}
                    className={`group relative overflow-hidden rounded-2xl ${photo ? 'bg-forest-deep' : 'bg-forest'} ${className}`}
                  >
                    {photo ? (
                      <>
                        <img
                          {...img(photo, SIZES.half)}
                          alt={name}
                          loading="lazy"
                          className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                        />
                        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-forest-deep/85 to-transparent" />
                      </>
                    ) : (
                      <div className="absolute inset-0 flex items-start p-5 text-ochre">
                        <Icon className="size-9" />
                      </div>
                    )}
                    <figcaption className="absolute inset-x-0 bottom-0 p-4 text-paper sm:p-5">
                      <span className="block font-serif text-lg leading-tight font-semibold sm:text-xl">{name}</span>
                      {!photo && <span className="mt-1 block text-xs text-paper/75">{t.venue.photosSoon}</span>}
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="events-title" className="section container-site">
          <div>
          <h2 id="events-title" className="h2">
            {t.venue.eventsTitle}
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {t.venue.events.map((event, i) => (
              <li key={event.name} className="card-surface overflow-hidden">
                <img {...img(EVENT_IMAGES[i], SIZES.quarter)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="p-6">
                  <h3 className="h3-card">{event.name}</h3>
                  <p className="body-sm mt-2">{event.body}</p>
                </div>
              </li>
            ))}
          </ul>
          </div>
        </section>

        <section className="border-y border-ink/[0.06] bg-paper">
          <div className="section container-site grid gap-10 lg:grid-cols-2">
            <div aria-labelledby="info-title">
              <h2 id="info-title" className="h2 text-[1.75rem] sm:text-[2.25rem] xl:text-[2.5rem]">
                {t.venue.infoTitle}
              </h2>
              <dl className="mt-8 flex flex-col divide-y divide-line/40">
                {t.venue.info.map((row) => (
                  <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
                    <dt className="font-semibold">{row.label}</dt>
                    <dd className="text-muted">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div aria-labelledby="book-title">
              <h2 id="book-title" className="h2 text-[1.75rem] sm:text-[2.25rem] xl:text-[2.5rem]">
                {t.venue.stepsTitle}
              </h2>
              <ol className="mt-8 flex flex-col gap-6">
                {t.venue.steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ochre font-serif font-semibold text-ink">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{step.title}</h3>
                      <p className="body-sm mt-1">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="venue-cta" className="bg-forest-deep text-paper">
          <div className="container-site flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-16">
            <div className="max-w-xl">
              <h2 id="venue-cta" className="h2 text-[1.75rem] sm:text-[2.25rem] xl:text-[2.5rem]">
                {t.venue.ctaTitle}
              </h2>
              <p className="lead mt-3 text-paper/85">{t.venue.ctaBody}</p>
            </div>
            <ButtonLink href={wa} variant="ochre">
              {t.venue.cta}
            </ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
