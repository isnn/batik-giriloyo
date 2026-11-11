import { Bolt, Car, Hall, Joglo, Leaf, Musala, Sparkle, Toilet, Utensils } from '../components/Icons'

/** Icons for `venue.facilities`, in the same order as the copy. */
export const FACILITY_ICONS = [Joglo, Hall, Leaf, Car, Toilet, Musala, Bolt, Utensils, Sparkle]

/** Indexes into `venue.facilities` shown as key facilities on the home page. */
export const HIGHLIGHTS = [0, 1, 4, 5, 3]

/** Photos for `venue.events`, in the same order as the copy. */
export const EVENT_IMAGES = ['event-akad', 'event-budaya', 'event-gathering', 'event-prewedding']

/**
 * Bento tiles for the facility photo section. `facility` indexes `venue.facilities`.
 * `image: null` means no photo exists yet, so the tile shows its icon and a "photo coming soon" note.
 */
export const VENUE_PHOTOS: { facility: number; image: string | null; className: string }[] = [
  { facility: 0, image: 'bg-016', className: 'col-span-2 row-span-2' },
  { facility: 2, image: 'venue-halaman', className: '' },
  { facility: 5, image: 'venue-musala', className: '' },
  { facility: 4, image: 'venue-toilet', className: 'lg:col-span-2' },
  { facility: 3, image: 'venue-parkir', className: 'lg:col-span-2' },
]
