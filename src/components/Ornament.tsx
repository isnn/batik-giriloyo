import type { CSSProperties } from 'react'
import { ORNAMENTS, ornament, type OrnamentId } from '../lib/ornaments'

/**
 * Rendered px per viewBox unit, shared by all ornaments so line weight and size match.
 * Smaller on phones and tablets (set through --s in the className below) so the art
 * stays a quiet edge accent and never covers copy.
 */

const TONES = {
  light: 'linear-gradient(160deg, #e3a24c 0%, #c87512 48%, #8f4f0c 100%)',
  dark: 'linear-gradient(160deg, #f3d08a 0%, #e0a954 50%, #b9772a 100%)',
}

interface Placement {
  id: OrnamentId
  tone: keyof typeof TONES
  side: 'left' | 'right'
  /** Vertical anchor of the ornament inside its section. */
  anchor: 'top' | 'center' | 'bottom'
  /** Share of the width pushed past the page edge (0 to 1). */
  bleed: number
  /** Fade the artwork out where it meets a section boundary. */
  fade?: 'top' | 'bottom' | 'both'
  /** Mirror horizontally so the motif opens toward the content. */
  flip?: boolean
  /** Vertical nudge, in % of the ornament's own height. */
  shift?: number
  /** Opacity at the page edge; it falls off toward the content. */
  strength?: number
}

const SLOTS: Record<string, Placement> = {
  'hero-left': { id: 'orn-03', tone: 'light', side: 'left', anchor: 'center', bleed: 0.4 },
  'collection-right': { id: 'orn-04', tone: 'light', side: 'right', anchor: 'top', bleed: 0.35, fade: 'top', flip: true },
  'collection-bottom-left': { id: 'orn-02', tone: 'light', side: 'left', anchor: 'bottom', bleed: 0.4, fade: 'bottom', flip: true, shift: 8 },
  'order-right': { id: 'orn-01', tone: 'light', side: 'right', anchor: 'center', bleed: 0.4, fade: 'both' },
  'stories-left': { id: 'orn-03', tone: 'light', side: 'left', anchor: 'center', bleed: 0.4, fade: 'both' },
  'tour-left': { id: 'orn-01', tone: 'dark', side: 'left', anchor: 'center', bleed: 0.4, fade: 'both' },
  'visit-right': { id: 'orn-04', tone: 'dark', side: 'right', anchor: 'center', bleed: 0.35, fade: 'both' },
}

const FADES = {
  top: 'linear-gradient(to bottom, transparent, #000 25%)',
  bottom: 'linear-gradient(to top, transparent, #000 25%)',
  both: 'linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)',
}

/** Decorative botanical line art. Mostly pushed past the page edge on small screens so copy stays clear. */
export default function Ornament({ name }: { name: string }) {
  const p = SLOTS[name]
  if (!p) throw new Error(`Unknown ornament slot ${name}`)
  const { w, h } = ORNAMENTS[p.id]
  const bleedSmall = Math.min(p.bleed + 0.2, 0.7)
  const strength = p.strength ?? 0.95
  // Opacity gradient: solid at the page edge, thinning toward the copy so text stays readable.
  const inward = `linear-gradient(to ${p.side === 'left' ? 'right' : 'left'}, rgba(0,0,0,${strength}) 0%, rgba(0,0,0,${strength * 0.7}) 45%, rgba(0,0,0,${strength * 0.25}) 100%)`
  const layers = [`url(${ornament(p.id)})`, inward, ...(p.fade ? [FADES[p.fade]] : [])]
  const mask = layers.join(', ')
  const sizes = layers.map(() => '100% 100%').join(', ')
  const style = {
    width: `calc(var(--s) * ${w}px)`,
    height: `calc(var(--s) * ${h}px)`,
    [p.side]: `calc(var(--s) * ${-w}px * var(--b))`,
    '--b-sm': bleedSmall,
    '--b-lg': p.bleed,
    background: TONES[p.tone],
    maskImage: mask,
    WebkitMaskImage: mask,
    maskSize: sizes,
    WebkitMaskSize: sizes,
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskComposite: 'intersect',
    WebkitMaskComposite: 'source-in',
    ...(p.anchor === 'top' && { top: 0 }),
    ...(p.anchor === 'bottom' && { bottom: 0 }),
    ...(p.anchor === 'center' && { top: '50%' }),
    transform: `${p.anchor === 'center' ? `translateY(-${50 - (p.shift ?? 0)}%)` : p.shift ? `translateY(${p.shift}%)` : ''} ${p.flip ? 'scaleX(-1)' : ''}`.trim() || undefined,
  } as CSSProperties
  return (
    <div
      aria-hidden="true"
      style={style}
      className="pointer-events-none absolute [--b:var(--b-sm)] [--s:0.12] opacity-75 select-none sm:[--s:0.14] md:[--s:0.16] xl:[--b:var(--b-lg)] xl:[--s:0.2] xl:opacity-100"
    />
  )
}
