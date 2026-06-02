import RangeSlider from './RangeSlider'
import { BOARD_TYPES, CONDITIONS } from '../lib/constants'
import { brands as ALL_BRANDS } from '../data/brandsData'

// Faceted filter panel shared by the catalog (showBrandFilter) and brand pages
// (showBrandFilter=false). Purely controlled — all state lives in useBoardFilters.
export default function FilterPanel({
  filters,
  volumeBounds,
  activeCount,
  toggleArrayValue,
  setVolumeRange,
  resetFilters,
  showBrandFilter = true,
}) {
  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-ink-900">סינון</h2>
        {activeCount > 0 && (
          <button
            onClick={resetFilters}
            className="text-xs font-semibold text-reef-600 hover:text-reef-500"
          >
            ניקוי ({activeCount})
          </button>
        )}
      </div>

      {showBrandFilter && (
        <Section title="מותג">
          <div className="space-y-1">
            {ALL_BRANDS.map((b) => (
              <Checkbox
                key={b.slug}
                label={b.name}
                checked={filters.brands.includes(b.slug)}
                onChange={() => toggleArrayValue('brands', b.slug)}
              />
            ))}
          </div>
        </Section>
      )}

      <Section title="סוג גלשן">
        <div className="flex flex-wrap gap-2">
          {BOARD_TYPES.map((t) => {
            const active = filters.types.includes(t)
            return (
              <button
                key={t}
                onClick={() => toggleArrayValue('types', t)}
                className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-ink-900 bg-ink-900 text-white'
                    : 'border-ink-200 bg-white text-ink-600 hover:border-ink-400'
                }`}
              >
                {t}
              </button>
            )
          })}
        </div>
      </Section>

      <Section title={`נפח (${volumeBounds.min}–${volumeBounds.max} ל׳)`}>
        <RangeSlider
          min={volumeBounds.min}
          max={volumeBounds.max}
          value={filters.volume ?? [volumeBounds.min, volumeBounds.max]}
          onChange={setVolumeRange}
        />
      </Section>

      <Section title="מצב">
        <div className="space-y-1">
          {CONDITIONS.map((c) => (
            <Checkbox
              key={c}
              label={c}
              checked={filters.conditions.includes(c)}
              onChange={() => toggleArrayValue('conditions', c)}
            />
          ))}
        </div>
      </Section>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div>
      <h3 className="mb-3 text-[13px] font-bold uppercase tracking-wide text-ink-400">
        {title}
      </h3>
      {children}
    </div>
  )
}

function Checkbox({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1.5 text-sm text-ink-700 transition-colors hover:bg-foam">
      <span
        className={`flex h-4.5 w-4.5 items-center justify-center rounded border transition-colors ${
          checked ? 'border-reef-500 bg-reef-500' : 'border-ink-300 bg-white'
        }`}
        style={{ height: '18px', width: '18px' }}
      >
        {checked && (
          <svg
            className="h-3 w-3 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        )}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      <span className="font-medium">{label}</span>
    </label>
  )
}
