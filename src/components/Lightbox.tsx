import { useEffect, useRef } from 'react'
import type { GalleryPhoto } from '../content'
import { useContent } from '../lib/i18n'
import { image } from '../lib/images'
import { fill } from '../lib/lang'
import { ChevronLeft, ChevronRight, Close } from './Icons'

interface Props {
  photos: GalleryPhoto[]
  /** Index of the open photo, or null when closed. */
  index: number | null
  onChange: (index: number | null) => void
}

const control =
  'inline-flex size-12 items-center justify-center rounded-full bg-paper/10 text-paper ring-1 ring-paper/40 hover:bg-paper/20'

/**
 * Full-size photo viewer on the native <dialog>: the browser traps focus, closes on Esc
 * and returns focus to the tile that opened it. Left/right arrow keys step through photos.
 */
export default function Lightbox({ photos, index, onChange }: Props) {
  const t = useContent()
  const ref = useRef<HTMLDialogElement>(null)
  const open = index !== null

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const step = (delta: number) => {
    if (index === null) return
    onChange((index + delta + photos.length) % photos.length)
  }
  const photo = index === null ? null : photos[index]

  return (
    <dialog
      ref={ref}
      aria-label={t.gallery.dialog}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}
      onClick={(e) => {
        // A click on the backdrop (the dialog itself, not its content) closes it.
        if (e.target === e.currentTarget) onChange(null)
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-paper backdrop:bg-ink/80"
    >
      {photo && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-sm" aria-live="polite">
              {fill(t.gallery.counter, { n: (index ?? 0) + 1, total: photos.length })}
            </p>
            <button type="button" onClick={() => onChange(null)} aria-label={t.gallery.close} className={control}>
              <Close className="size-6" />
            </button>
          </div>
          <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-4 pb-4 sm:px-20">
            <img src={image(photo.image)} alt={photo.alt} className="max-h-full min-h-0 w-auto max-w-full rounded-lg object-contain" />
            <figcaption className="text-center text-sm text-paper/85">{photo.alt}</figcaption>
          </figure>
          <div className="flex justify-center gap-4 pb-6 sm:pointer-events-none sm:absolute sm:inset-x-4 sm:top-1/2 sm:justify-between sm:pb-0">
            <button type="button" onClick={() => step(-1)} aria-label={t.gallery.prev} className={`${control} sm:pointer-events-auto`}>
              <ChevronLeft className="size-6" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label={t.gallery.next} className={`${control} sm:pointer-events-auto`}>
              <ChevronRight className="size-6" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
