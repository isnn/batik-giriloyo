import ButtonLink from "../components/ButtonLink";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Seo from "../components/Seo";
import TierCard from "../components/TierCard";
import { getTours } from "../content";
import { useContent, useLang } from "../lib/i18n";
import { image } from "../lib/images";
import { STEP_FOCUS, STEP_IMAGES } from "../lib/tourSteps";

/** Photos for `tourPage.addons`: basic workshop, snacks, lunch. */
const ADDON_IMAGES = ["bg-003", "addon-snack", "addon-pecel"];
import { waLink } from "../lib/whatsapp";

export default function ToursPage() {
  const t = useContent();
  const lang = useLang();
  const tiers = getTours(lang);
  return (
    <>
      <Seo
        title={t.meta.toursTitle}
        description={t.meta.toursDesc}
        path="/paket-wisata"
      />
      <Header active="tours" />
      <main className="bg-ivory">
        <section className="relative overflow-hidden bg-forest-deep text-paper">
          <img
            src={image("bg-008")}
            alt={t.alt.tour}
            className="absolute inset-0 size-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_44_32/0.95)_0%,rgb(7_44_32/0.85)_45%,rgb(7_44_32/0.45)_100%)]"
          />
          <div className="container-site relative py-16 lg:py-24">
            <h1 className="max-w-2xl text-[2.25rem] leading-[1.08] font-semibold sm:text-5xl xl:text-[3.5rem]">
              {t.tourPage.h1}
            </h1>
            <p className="lead mt-5 max-w-xl text-paper/85">
              {t.tourPage.desc}
            </p>
            <ul className="mt-8 flex flex-col gap-2 text-sm sm:flex-row sm:gap-8">
              <li>{t.tour.meta1}</li>
              <li>{t.tour.meta2}</li>
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="tiers-title"
          className="section container-site"
        >
          <h2 id="tiers-title" className="h2">
            {t.tourPage.tiersTitle}
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {tiers.map((tier) => (
              <li key={tier.id}>
                <TierCard tier={tier} />
              </li>
            ))}
          </ul>
          <p className="body-sm mt-6 max-w-3xl">{t.tourPage.groupNote}</p>
        </section>

        <section
          aria-labelledby="addons-title"
          className="border-y border-ink/[0.06] bg-paper"
        >
          <div className="section container-site grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div>
              <h2
                id="addons-title"
                className="h2 text-[1.75rem] sm:text-[2.25rem] xl:text-[2.5rem]"
              >
                {t.tourPage.addonsTitle}
              </h2>
              <p className="lead mt-4">{t.tourPage.addonsDesc}</p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3">
              {t.tourPage.addons.map((addon, i) => (
                <li key={addon.name} className="card-surface overflow-hidden">
                  <img
                    src={image(ADDON_IMAGES[i])}
                    alt={addon.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-6">
                    <span className="font-serif text-sm font-semibold text-ochre-dark">
                      0{i + 1}
                    </span>
                    <h3 className="h3-card mt-2">{addon.name}</h3>
                    <p className="body-sm mt-2">{addon.body}</p>
                    <p className="mt-3 text-sm font-semibold text-forest">
                      {t.tourPage.onRequest}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="steps-title"
          className="section container-site"
        >
          <h2 id="steps-title" className="h2">
            {t.tourPage.stepsTitle}
          </h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.tour.steps.map((step, i) => (
              <li key={step.title} className="card-surface overflow-hidden">
                <img
                  src={image(STEP_IMAGES[i])}
                  alt={t.alt.steps[i]}
                  loading="lazy"
                  className={`aspect-[2.1/1] w-full object-cover ${STEP_FOCUS[i]}`}
                />
                <div className="px-5 pt-5 pb-6">
                  <span className="font-serif text-sm font-semibold text-ochre-dark">
                    {i + 1}
                  </span>
                  <h3 className="h3-card mt-1">{step.title}</h3>
                  <p className="body-sm mt-1.5">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="faq-title"
          className="border-t border-ink/[0.06] bg-paper"
        >
          <div className="section container-site grid gap-10 lg:grid-cols-2">
            <div>
              <h2
                id="faq-title"
                className="h2 text-[1.75rem] sm:text-[2.25rem] xl:text-[2.5rem]"
              >
                {t.tourPage.faqTitle}
              </h2>
              <dl className="mt-8 flex flex-col divide-y divide-line/40">
                {t.tourPage.faq.map((item) => (
                  <div key={item.q} className="py-5">
                    <dt className="font-semibold">{item.q}</dt>
                    <dd className="body-sm mt-1.5">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="self-start rounded-2xl bg-forest-deep p-8 text-paper lg:p-10">
              <h2 className="h2 text-[1.75rem] sm:text-[2.25rem]">
                {t.tourPage.ctaTitle}
              </h2>
              <p className="lead mt-4 text-paper/85">{t.tourPage.ctaBody}</p>
              <ButtonLink
                href={waLink(t.common.waTour)}
                variant="ochre"
                className="mt-8"
              >
                {t.tour.cta}
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer active="tours" />
    </>
  );
}
