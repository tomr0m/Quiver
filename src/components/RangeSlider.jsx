import { useId } from 'react'

// Dual-handle volume range slider (two stacked range inputs sharing a track).
export default function RangeSlider({ min, max, value, onChange, unit = 'ל׳' }) {
  const id = useId()
  const [lo, hi] = value ?? [min, max]
  const span = Math.max(max - min, 1)
  const loPct = ((lo - min) / span) * 100
  const hiPct = ((hi - min) / span) * 100

  const handleLo = (e) => {
    const next = Math.min(Number(e.target.value), hi)
    onChange([next, hi])
  }
  const handleHi = (e) => {
    const next = Math.max(Number(e.target.value), lo)
    onChange([lo, next])
  }

  return (
    <div className="select-none">
      <div className="mb-3 flex items-center justify-between text-sm font-medium text-ink-700">
        <span>
          {lo} {unit}
        </span>
        <span>
          {hi} {unit}
        </span>
      </div>

      <div className="relative h-5">
        {/* track */}
        <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-ink-100" />
        {/* active fill (RTL-aware: position from the right) */}
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-reef-500"
          style={{ right: `${loPct}%`, left: `${100 - hiPct}%` }}
        />
        <input
          aria-label={`${id}-min`}
          type="range"
          className="q-range absolute inset-0 h-5 w-full"
          min={min}
          max={max}
          value={lo}
          onChange={handleLo}
        />
        <input
          aria-label={`${id}-max`}
          type="range"
          className="q-range absolute inset-0 h-5 w-full"
          min={min}
          max={max}
          value={hi}
          onChange={handleHi}
        />
      </div>
    </div>
  )
}
