import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from './Icons'

const PANEL_WIDTH = 208 // min-w-52

/**
 * "Lainnya" disclosure: a button that toggles a list of links to the remaining home sections.
 * Used in the header (opens down) and the footer (opens up). The panel aligns to the button's
 * left edge when it fits on screen, otherwise to its right edge.
 */
export default function MoreMenu({
  label,
  items,
  active,
  placement = 'down',
}: {
  label: string
  items: { label: string; to: string }[]
  active: boolean
  placement?: 'down' | 'up'
}) {
  const [open, setOpen] = useState(false)
  const [alignLeft, setAlignLeft] = useState(false)
  const root = useRef<HTMLLIElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const toggle = () => {
    if (!open && button.current) {
      setAlignLeft(button.current.getBoundingClientRect().left + PANEL_WIDTH <= window.innerWidth - 8)
    }
    setOpen((o) => !o)
  }

  return (
    <li
      ref={root}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={toggle}
        className={`inline-flex min-h-11 items-center gap-1.5 border-b-2 ${
          active ? 'border-ochre' : 'border-transparent hover:border-current/30'
        }`}
      >
        {label}
        <ChevronDown
          className={`size-4 transition-transform ${open !== (placement === 'up') ? 'rotate-180' : ''}`}
        />
      </button>
      <ul
        id={id}
        hidden={!open}
        className={`absolute z-50 min-w-52 rounded-xl border border-ivory-alt bg-paper py-2 text-base font-normal text-ink shadow-lg ${
          alignLeft ? 'left-0' : 'right-0'
        } ${placement === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'}`}
      >
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to} onClick={() => setOpen(false)} className="flex min-h-11 items-center px-5 hover:bg-ivory">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  )
}
