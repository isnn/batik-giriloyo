import { useContent } from '../lib/i18n'

const initials = (name: string) =>
  name
    .split(' ')
    .filter((w) => w !== 'Ibu')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)

export default function Testimonials() {
  const t = useContent()
  return (
    <section id="testimoni" aria-labelledby="testimoni-title" className="section border-t border-ink/[0.06] bg-paper">
      <div className="container-site">
        <h2 id="testimoni-title" className="h2 max-w-2xl">
          {t.testimonials.h2}
        </h2>

        <ul className="mt-10 grid gap-5 md:grid-cols-3 xl:mt-12 xl:gap-6">
          {t.testimonials.items.map((item) => (
            <li key={item.name}>
              <figure className="card-surface flex h-full flex-col p-6 shadow-none xl:p-8">
                <span aria-hidden="true" className="font-serif text-5xl leading-none text-ochre-dark/70">
                  “
                </span>
                <blockquote className="mt-2 flex-1 font-serif text-lg leading-relaxed xl:text-[1.1875rem]">
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line/40 pt-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-paper"
                  >
                    {initials(item.name)}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-sm font-bold">{item.name}</span>
                    <span className="text-[0.8125rem] text-muted">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
