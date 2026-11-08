import { useContent, useLang } from '../lib/i18n'
import { Link } from 'react-router-dom'
import { ArrowRight, Fabric, Store, Truck, WhatsApp } from './Icons'
import Ornament from './Ornament'

const ICONS = [Fabric, WhatsApp, Truck]

export default function Order() {
  const t = useContent()
  const lang = useLang()
  return (
    <section id="cara-order" aria-labelledby="cara-order-title" className="section relative overflow-hidden bg-ivory">
      <Ornament name="order-right" />
      <div className="container-site relative">
        <h2 id="cara-order-title" className="h2 text-center">
          {t.order.h2}
        </h2>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 xl:mt-16 xl:px-6">
          {t.order.steps.map((step, i) => {
            const Icon = ICONS[i]
            return (
              <li
                key={step.num}
                className="flex gap-5 md:border-l md:border-line/30 md:px-6 md:first:border-l-0 md:first:pl-0 xl:gap-7 xl:px-10"
              >
                <Icon className="size-11 shrink-0 text-ochre-dark xl:size-14" />
                <div>
                  <p className="font-serif text-sm font-semibold tracking-[0.12em] text-ochre-dark">{step.num}</p>
                  <h3 className="h3-card mt-2 xl:text-[1.375rem]">{step.title}</h3>
                  <p className="body-sm mt-2.5 max-w-[17rem]">{step.body}</p>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="mt-12 flex flex-col gap-5 rounded-2xl bg-sand p-6 ring-1 ring-ink/[0.05] sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6 xl:mt-16">
          <div className="flex items-center gap-5">
            <Store className="size-10 shrink-0 text-ochre-dark" />
            <span aria-hidden="true" className="hidden h-12 w-px bg-line/40 sm:block" />
            <p className="text-sm xl:text-base">
              <strong className="block text-base xl:text-[1.0625rem]">{t.order.hintTitle}</strong>
              <span className="text-muted">{t.order.hintBody}</span>
            </p>
          </div>
          <Link
            to={`/${lang}/#cara-order`}
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start rounded-full bg-forest py-1.5 pr-1.5 pl-6 text-sm font-bold text-paper shadow-sm hover:bg-forest-deep sm:self-auto xl:text-base"
          >
            {t.order.cta}
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-ochre text-ink transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
