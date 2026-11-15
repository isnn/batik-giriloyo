import { useState } from 'react'
import { getGallery } from '../content'
import { useContent, useLang } from '../lib/i18n'
import { img, SIZES } from '../lib/images'
import { fill } from '../lib/lang'
import { Expand } from './Icons'
import Lightbox from './Lightbox'

const SPANS = {
  '': '',
  wide: 'sm:col-span-2',
  tall: 'row-span-2',
}

/** Photo grid; each tile opens the photo full size. */
export default function Gallery() {
  const t = useContent()
  const lang = useLang()
  const photos = getGallery(lang)
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="galeri" aria-labelledby="galeri-title" className="section border-t border-ink/[0.06] bg-paper">
      <div className="container-site">
        <div className="max-w-2xl">
          <h2 id="galeri-title" className="h2 ">
            {t.gallery.h2}
          </h2>
          <p className="lead mt-4">{t.gallery.desc}</p>
        </div>
        <ul className="mt-10 grid grid-flow-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-3 lg:grid-cols-4 lg:gap-4 xl:auto-rows-[13rem]">
          {photos.map((photo, i) => (
            <li key={`${photo.image}-${i}`} className={SPANS[photo.span]}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={fill(t.gallery.open, { alt: photo.alt })}
                className="group relative block size-full overflow-hidden rounded-xl"
              >
                <img
                  {...img(photo.image, SIZES.half)}
                  alt={photo.alt}
                  loading="lazy"
                  className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2 bottom-2 inline-flex size-9 items-center justify-center rounded-full bg-ink/60 text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="size-4" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox photos={photos} index={open} onChange={setOpen} />
    </section>
  )
}
