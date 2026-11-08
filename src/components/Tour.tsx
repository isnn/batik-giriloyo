import { getConfig } from '../content'
import { useContent, useLang } from '../lib/i18n'
import { image } from '../lib/images'
import ButtonLink from './ButtonLink'
import { ArrowRight, Clock, Users } from './Icons'
import Ornament from './Ornament'
import { STEP_FOCUS, STEP_IMAGES } from '../lib/tourSteps'


export default function Tour() {
  const t = useContent()
  const lang = useLang()
  const waHref = `${getConfig().phones[0].waUrl}?text=${encodeURIComponent(t.common.waTour)}`
  const meta = [
    { icon: Users, text: t.tour.meta1 },
    { icon: Clock, text: t.tour.meta2 },
  ]
  return (
    <section
      id="paket-wisata"
      aria-labelledby="paket-wisata-title"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_30%_40%,#0b4a33_0%,#072c20_65%)] text-paper"
    >
      {/* Desktop: the joglo photo fills the section; scrims keep the text column and step cards readable. */}
      <div className="absolute inset-0 hidden lg:block">
        <img src={image('bg-008')} alt={t.alt.tour} loading="lazy" className="size-full object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_44_32/0.96)_0%,rgb(7_44_32/0.88)_34%,rgb(7_44_32/0.45)_62%,rgb(7_44_32/0.2)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(0deg,rgb(7_44_32/0.92)_0%,rgb(7_44_32/0.6)_30%,transparent_58%)]"
        />
      </div>
      <Ornament name="tour-left" />

      <div className="section container-site relative">
        <div className="xl:pl-6">
          <div className="lg:max-w-[50%]">
            <h2 id="paket-wisata-title" className="h2 lg:max-w-[36rem]">
              {t.tour.h2}
            </h2>
            <p className="lead mt-5 max-w-xl text-paper/85">{t.tour.desc}</p>
          </div>
          <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={waHref} variant="ochre" className="sm:min-w-64">
                {t.tour.cta}
              </ButtonLink>
              <ButtonLink to={`/${lang}/paket-wisata`} variant="ghost">
                {t.tour.all}
              </ButtonLink>
            </div>
            <ul className="flex flex-col gap-4 text-sm sm:flex-row sm:gap-0 xl:text-[0.9375rem]">
              {meta.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 sm:max-w-[17rem] sm:border-l sm:border-paper/20 sm:px-8">
                  <Icon className="size-8 shrink-0 text-ochre xl:size-10" />
                  <span className="text-balance">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <img
          src={image('bg-008')}
          alt={t.alt.tour}
          loading="lazy"
          className="mt-10 aspect-[16/9] w-full rounded-xl object-cover lg:hidden"
        />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-12 xl:px-6">
          {t.tour.steps.map((step, i) => (
            <li key={step.title} className="relative">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-card text-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
                <div className="relative">
                  <img
                    src={image(STEP_IMAGES[i])}
                    alt={t.alt.steps[i]}
                    loading="lazy"
                    className={`aspect-[2.1/1] w-full object-cover ${STEP_FOCUS[i]}`}
                  />
                  <span className="absolute top-3 left-3 inline-flex size-10 items-center justify-center rounded-full bg-paper font-serif text-base font-semibold text-ink shadow-sm">
                    {i + 1}
                  </span>
                </div>
                <div className="px-5 pt-5 pb-6">
                  <h3 className="h3-card">{step.title}</h3>
                  <p className="body-sm mt-1.5">{step.body}</p>
                </div>
              </article>
              {i < t.tour.steps.length - 1 && (
                <ArrowRight className="absolute top-1/2 -right-9 hidden size-5 -translate-y-1/2 text-paper/80 lg:block" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
