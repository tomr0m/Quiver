import { useMemo, useState, useCallback } from 'react'

// Centralised filter state + filtering logic, reused by the global catalog and
// by each brand page. Pass `lockBrand` (a brandSlug) to scope results to one
// brand and hide the brand facet from the UI.
export function useBoardFilters(boards, { lockBrand = null } = {}) {
  const [filters, setFilters] = useState(() => emptyFilters())

  // Volume bounds derived from the (already brand-scoped) dataset.
  const volumeBounds = useMemo(() => {
    const scoped = lockBrand
      ? boards.filter((b) => b.brandSlug === lockBrand)
      : boards
    if (scoped.length === 0) return { min: 0, max: 100 }
    const vols = scoped.map((b) => b.volume)
    return { min: Math.floor(Math.min(...vols)), max: Math.ceil(Math.max(...vols)) }
  }, [boards, lockBrand])

  const toggleArrayValue = useCallback((key, value) => {
    setFilters((prev) => {
      const set = new Set(prev[key])
      set.has(value) ? set.delete(value) : set.add(value)
      return { ...prev, [key]: [...set] }
    })
  }, [])

  const setVolumeRange = useCallback((range) => {
    setFilters((prev) => ({ ...prev, volume: range }))
  }, [])

  const setSearch = useCallback((q) => {
    setFilters((prev) => ({ ...prev, search: q }))
  }, [])

  const setSort = useCallback((sort) => {
    setFilters((prev) => ({ ...prev, sort }))
  }, [])

  const resetFilters = useCallback(() => setFilters(emptyFilters()), [])

  const filtered = useMemo(() => {
    const { brands, types, conditions, volume, search, sort } = filters
    const q = search.trim().toLowerCase()

    let result = boards.filter((board) => {
      if (lockBrand && board.brandSlug !== lockBrand) return false
      if (brands.length && !brands.includes(board.brandSlug)) return false
      if (types.length && !types.includes(board.type)) return false
      if (conditions.length && !conditions.includes(board.condition)) return false
      if (volume) {
        if (board.volume < volume[0] || board.volume > volume[1]) return false
      }
      if (q) {
        const haystack = `${board.modelName} ${board.brand} ${board.type}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })

    result = sortBoards(result, sort)
    return result
  }, [boards, filters, lockBrand])

  const activeCount = useMemo(() => countActive(filters), [filters])

  return {
    filters,
    filtered,
    volumeBounds,
    activeCount,
    toggleArrayValue,
    setVolumeRange,
    setSearch,
    setSort,
    resetFilters,
  }
}

function emptyFilters() {
  return {
    brands: [],
    types: [],
    conditions: [],
    volume: null, // [min, max] or null = unbounded
    search: '',
    sort: 'relevance',
  }
}

function countActive(f) {
  return (
    f.brands.length +
    f.types.length +
    f.conditions.length +
    (f.volume ? 1 : 0) +
    (f.search.trim() ? 1 : 0)
  )
}

function sortBoards(list, sort) {
  const copy = [...list]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'volume-asc':
      return copy.sort((a, b) => a.volume - b.volume)
    case 'volume-desc':
      return copy.sort((a, b) => b.volume - a.volume)
    default:
      return copy
  }
}
