import { getConfig } from '../content'
import { useContent } from '../lib/i18n'
import { img, SIZES } from '../lib/images'
import ButtonLink from './ButtonLink'
import { Clock, Pin, WhatsApp } from './Icons'
import Ornament from './Ornament'

export default function Visit() {
  const t = useContent()
  const config = getConfig()
  return (
    <section id="kontak" aria-labelledby="kontak-title" className="relative overflow-hidden bg-forest-deep text-paper">
      {/* Desktop, as in the design: the photo sits under the heading with a soft left scrim, clears in the
          middle, then deepens to solid green behind the contacts. */}
      <div className="absolute inset-0 hidden lg:block">
        <img {...img('bg-016', SIZES.full)} alt={t.alt.visit} loading="lazy" className="size-full object-cover object-[35%_center]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_44_32/0.88)_0%,rgb(7_44_32/0.6)_28%,rgb(7_44_32/0.12)_50%,rgb(7_44_32/0.55)_60%,rgb(7_44_32/0.97)_68%,#072c20_76%)]"
        />
      </div>
      <Ornament name="visit-right" />

      <div className="container-site relative grid gap-8 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-center lg:gap-12 lg:py-24 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] xl:py-28">
        <div className="lg:max-w-[22rem] xl:max-w-[28rem]">
          <h2 id="kontak-title" className="h2 xl:text-[2.75rem]">
            {t.visit.h2}
          </h2>
          <p className="lead mt-5 text-paper/85">{t.visit.body}</p>
          <ButtonLink href={config.mapUrl} variant="ochre" className="mt-9">
            {t.visit.cta}
          </ButtonLink>
          <img
            {...img('bg-016', SIZES.full)}
            alt={t.alt.visit}
            loading="lazy"
            className="mt-8 aspect-[16/9] w-full rounded-xl object-cover lg:hidden"
          />
        </div>

        <div className="lg:pl-8 xl:pl-10">
          <h3 className="eyebrow font-sans text-ochre">{t.visit.contact}</h3>
          <ul className="mt-6 flex flex-col gap-6 text-[0.9375rem] leading-relaxed xl:text-base">
            <li className="flex gap-4">
              <WhatsApp className="size-8 shrink-0 text-ochre" />
              <span className="flex flex-col">
                {config.phones.map((phone) => (
                  <a key={phone.tel} href={`tel:${phone.tel}`} className="inline-flex min-h-7 items-center hover:underline">
                    {phone.display}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-4">
              <Pin className="size-8 shrink-0 text-ochre" />
              <address className="not-italic">{config.address}</address>
            </li>
            <li className="flex gap-4">
              <Clock className="size-8 shrink-0 text-ochre" />
              <span>
                {t.visit.hoursLabel}
                <br />
                {t.visit.hoursTime}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
