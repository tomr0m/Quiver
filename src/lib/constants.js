// Shared option lists + helpers used across filters, badges and cards.

export const BOARD_TYPES = ['שורטבורד', 'פיש', 'פאנבורד', 'לונגבורד', 'ספוג']

export const CONDITIONS = ['חדש', 'כמו חדש', 'טוב', 'משומש']

export const FIN_SYSTEMS = ['FCS II', 'Futures', 'Single Fin']

// New vs. used grouping for the prominent card badge.
export const NEW_CONDITIONS = ['חדש']

export function isNew(condition) {
  return NEW_CONDITIONS.includes(condition)
}

// Visual styling per condition (used by ConditionBadge).
export const CONDITION_STYLE = {
  חדש: 'bg-reef-500 text-white',
  'כמו חדש': 'bg-ink-900 text-white',
  טוב: 'bg-ink-100 text-ink-700',
  משומש: 'bg-foam text-ink-600',
}

export const ILS = new Intl.NumberFormat('he-IL', {
  style: 'currency',
  currency: 'ILS',
  maximumFractionDigits: 0,
})

export function formatPrice(value) {
  return ILS.format(value)
}
