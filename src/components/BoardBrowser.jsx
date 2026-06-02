import { useState } from 'react'
import { useBoardFilters } from '../hooks/useBoardFilters'
import FilterPanel from './FilterPanel'
import ProductGrid from './ProductGrid'

// Combines the filter state, sticky desktop sidebar, mobile filter drawer and
// the product grid. `lockBrand` scopes everything to a single brand.
export default function BoardBrowser({ boards, lockBrand = null }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const fx = useBoardFilters(boards, { lockBrand })

  const panelProps = {
    filters: fx.filters,
    volumeBounds: fx.volumeBounds,
    activeCount: fx.activeCount,
    toggleArrayValue: fx.toggleArrayValue,
    setVolumeRange: fx.setVolumeRange,
    resetFilters: fx.resetFilters,
    showBrandFilter: !lockBrand,
  }

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-24 rounded-2xl border border-ink-100 bg-white p-6">
          <FilterPanel {...panelProps} />
        </div>
      </aside>

      {/* Main column */}
      <div className="min-w-0 flex-1">
        {/* Search + mobile filter trigger */}
        <div className="mb-6 flex items-center gap-3">
          <div className="relative flex-1">
            <SearchIcon />
            <input
              type="search"
              value={fx.filters.search}
              onChange={(e) => fx.setSearch(e.target.value)}
              placeholder="חיפוש דגם, מותג או סוג…"
              className="w-full rounded-xl border border-ink-200 bg-white py-2.5 pr-10 pl-4 text-sm text-ink-800 placeholder:text-ink-400 focus:border-reef-500 focus:outline-none focus:ring-2 focus:ring-reef-400/30"
            />
          </div>
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-700 lg:hidden"
          >
            <FilterIcon />
            סינון
            {fx.activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-reef-500 px-1 text-[11px] font-bold text-white">
                {fx.activeCount}
              </span>
            )}
          </button>
        </div>

        <ProductGrid
          boards={fx.filtered}
          count={fx.filtered.length}
          sort={fx.filters.sort}
          onSortChange={fx.setSort}
        />
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-[85%] max-w-sm overflow-y-auto bg-sand p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-lg font-bold">סינון תוצאות</span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1 text-ink-500 hover:bg-foam"
                aria-label="סגירה"
              >
                <CloseIcon />
              </button>
            </div>
            <FilterPanel {...panelProps} />
            <button
              onClick={() => setDrawerOpen(false)}
              className="mt-8 w-full rounded-xl bg-ink-900 py-3 text-sm font-bold text-white"
            >
              הצגת {fx.filtered.length} גלשנים
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function SearchIcon() {
  return (
    <svg className="absolute right-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink-400" style={{ height: 18, width: 18 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  )
}

function FilterIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 6h16M7 12h10M10 18h4" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}
