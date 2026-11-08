import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

/** 24px line icons on one grid: 1.6 stroke, round caps, 2px safe area. */
function Line({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export const ArrowRight = (p: IconProps) => (
  <Line {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Line>
)
export const Clock = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3 2" />
  </Line>
)
export const Pin = (p: IconProps) => (
  <Line {...p}>
    <path d="M19.5 10c0 5.2-6 10.4-7.1 11.3a.6.6 0 0 1-.8 0C10.5 20.4 4.5 15.2 4.5 10a7.5 7.5 0 0 1 15 0z" />
    <circle cx="12" cy="10" r="2.6" />
  </Line>
)
export const WhatsApp = (p: IconProps) => (
  <Line {...p}>
    <path d="M3.5 20.5l1.3-4.4a8.5 8.5 0 1 1 3.1 3.1z" />
    <path d="M9.2 8.2c.3-.3.8-.3 1 .1l.8 1.6c.1.3 0 .6-.2.8l-.5.5a5.6 5.6 0 0 0 2.5 2.5l.5-.5c.2-.2.5-.3.8-.2l1.6.8c.4.2.4.7.1 1l-.5.6c-.6.6-1.6.8-2.5.4a8.6 8.6 0 0 1-4.5-4.5c-.4-.9-.2-1.9.4-2.5z" />
  </Line>
)
export const Users = (p: IconProps) => (
  <Line {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
  </Line>
)
export const Bag = (p: IconProps) => (
  <Line {...p}>
    <path d="M5.5 7.5h13l1 12.5h-15z" />
    <path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
  </Line>
)
/** Batik cloth hanging from a rod, with a dotted motif. */
export const Fabric = (p: IconProps) => (
  <Line {...p}>
    <path d="M3 4.5h18" />
    <path d="M5 4.5v13.5c2.3-1.2 4.7 1.2 7 0s4.7-1.2 7 0V4.5" />
    <path d="M9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01" strokeWidth={2.4} />
  </Line>
)
export const Truck = (p: IconProps) => (
  <Line {...p}>
    <path d="M14 16.5V6.5a1 1 0 0 0-1-1H3.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h1.6M14 9h3.6l3.9 4v3.5h-1.6M9 16.5h6.6" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="18" cy="17" r="2" />
  </Line>
)
export const Store = (p: IconProps) => (
  <Line {...p}>
    <path d="M4 4h16l1.5 5.5a2.4 2.4 0 0 1-4.75.5 2.4 2.4 0 0 1-4.75 0 2.4 2.4 0 0 1-4.75 0A2.4 2.4 0 0 1 2.5 9.5z" />
    <path d="M4.5 12v8h15v-8M10 20v-4.5h4V20" />
  </Line>
)
export const Menu = (p: IconProps) => (
  <Line {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Line>
)
export const Close = (p: IconProps) => (
  <Line {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Line>
)
/** Kawung: four petals around a centre point. */
export const Motif = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 3.5c2.2 2.2 2.2 5.3 0 7.5-2.2-2.2-2.2-5.3 0-7.5zM12 13c2.2 2.2 2.2 5.3 0 7.5-2.2-2.2-2.2-5.3 0-7.5zM3.5 12c2.2-2.2 5.3-2.2 7.5 0-2.2 2.2-5.3 2.2-7.5 0zM13 12c2.2-2.2 5.3-2.2 7.5 0-2.2 2.2-5.3 2.2-7.5 0z" />
  </Line>
)
/** Dye drop for synthetic colours. */
export const Drop = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 3.5c3.6 4.3 6 7.7 6 10.7a6 6 0 0 1-12 0c0-3 2.4-6.4 6-10.7z" />
    <path d="M9.2 14.6a2.9 2.9 0 0 0 2.6 2.7" />
  </Line>
)
/** Leaf for natural dye batik. */
export const Leaf = (p: IconProps) => (
  <Line {...p}>
    <path d="M6.5 19.5C4.5 12 9.5 4.8 20 4c.6 9.5-4.6 15.5-13.5 15.5z" />
    <path d="M3.5 21.5c3-5 7-9.5 12-12.5" />
  </Line>
)
export const ChevronLeft = (p: IconProps) => (
  <Line {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Line>
)
export const ChevronRight = (p: IconProps) => (
  <Line {...p}>
    <path d="M9 5l7 7-7 7" />
  </Line>
)
/** Joglo: stepped Javanese roof on posts. */
export const Joglo = (p: IconProps) => (
  <Line {...p}>
    <path d="M9 3.5h6l2.5 4.5H6.5zM3 12l3.5-4h11l3.5 4z" />
    <path d="M6 12v8.5M18 12v8.5M10 12v8.5M14 12v8.5M3.5 20.5h17" />
  </Line>
)
export const Car = (p: IconProps) => (
  <Line {...p}>
    <path d="M4 16.5V12l2-5h12l2 5v4.5M4 12h16" />
    <circle cx="7.5" cy="16.5" r="1.8" />
    <circle cx="16.5" cy="16.5" r="1.8" />
  </Line>
)
export const Bolt = (p: IconProps) => (
  <Line {...p}>
    <path d="M13 3L5 13.5h6L10 21l8-10.5h-6z" />
  </Line>
)
export const Utensils = (p: IconProps) => (
  <Line {...p}>
    <path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10" />
    <path d="M17 21V3c-2.2 1.6-3 4.6-3 8h3" />
  </Line>
)
export const Sparkle = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" />
    <path d="M19 16v4M17 18h4" />
  </Line>
)
export const Phone = (p: IconProps) => (
  <Line {...p}>
    <path d="M5 3.5h3.5l1.7 4.3-2.3 1.4a11 11 0 0 0 6.9 6.9l1.4-2.3 4.3 1.7V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />
  </Line>
)
export const Expand = (p: IconProps) => (
  <Line {...p}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </Line>
)

export const Hall = (p: IconProps) => (
  <Line {...p}>
    <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6M9 12h.01M15 12h.01" />
  </Line>
)
export const Toilet = (p: IconProps) => (
  <Line {...p}>
    <circle cx="7" cy="5" r="1.6" />
    <circle cx="17" cy="5" r="1.6" />
    <path d="M5 21v-7H4l1.5-5h3L10 14H9v7M17 21v-5h-2.5L16 9h2l1.5 7H19v5M12 4v17" />
  </Line>
)
export const Musala = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 2v2.5M5 21v-7a7 7 0 0 1 14 0v7M3 21h18M10 21v-4a2 2 0 0 1 4 0v4" />
  </Line>
)
export const ChevronDown = (p: IconProps) => (
  <Line {...p}>
    <path d="M6 9l6 6 6-6" />
  </Line>
)
