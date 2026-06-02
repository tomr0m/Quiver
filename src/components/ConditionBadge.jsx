import { CONDITION_STYLE, isNew } from '../lib/constants'

// Prominent badge separating new boards from used (private-seller) boards.
export default function ConditionBadge({ condition, className = '' }) {
  const style = CONDITION_STYLE[condition] ?? 'bg-ink-100 text-ink-700'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-tight ${style} ${className}`}
    >
      {isNew(condition) && (
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-white/90" />
      )}
      {condition}
    </span>
  )
}
