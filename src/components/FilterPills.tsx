import { useContent } from '../lib/i18n'
import { FILTERS, type ProductFilter } from '../lib/products'
import { TAG_ICONS } from './tagIcons'

interface Props {
  value: ProductFilter
  onChange: (filter: ProductFilter) => void
  controls: string
}

export default function FilterPills({ value, onChange, controls }: Props) {
  const t = useContent()
  return (
    <div role="group" aria-label={t.nav.collection} className="flex flex-wrap gap-2">
      {FILTERS.map((f) => {
        const Icon = f === 'all' ? null : TAG_ICONS[f]
        return (
          <button
            key={f}
            type="button"
            aria-pressed={value === f}
            aria-controls={controls}
            onClick={() => onChange(f)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold ${
              value === f ? 'border-forest bg-forest text-paper' : 'border-ivory-alt bg-paper text-ink hover:border-line'
            }`}
          >
            {Icon && <Icon className="size-4 shrink-0" />}
            {t.collection.filter[f]}
          </button>
        )
      })}
    </div>
  )
}
