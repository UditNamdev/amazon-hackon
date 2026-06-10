import { useState, useMemo, useCallback } from 'react'
import { smartphones, PRICE_RANGES } from '../data/smartphones'
import FiltersSidebar from './FiltersSidebar'
import ProductResultCard from './ProductResultCard'
import SortBar from './SortBar'

// ── Initial filter state ──────────────────────────────────────────────────────
const INITIAL_FILTERS = {
  brands:      [],
  storage:     [],
  ram:         [],
  priceRanges: [],
  minRating:   0,
  inStockOnly: false,
}

// ── Apply all filters then sort ───────────────────────────────────────────────
function applyFiltersAndSort(products, query, filters, sortBy) {
  let results = [...products]

  // Text search across title + brand
  if (query.trim()) {
    const q = query.toLowerCase()
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
    )
  }

  // Brand
  if (filters.brands.length > 0) {
    results = results.filter((p) => filters.brands.includes(p.brand))
  }

  // Storage — "512GB+" catches anything ≥ 512
  if (filters.storage.length > 0) {
    results = results.filter((p) => {
      if (filters.storage.includes('512GB+') && parseInt(p.storage) >= 512) return true
      return filters.storage.includes(p.storage)
    })
  }

  // RAM
  if (filters.ram.length > 0) {
    results = results.filter((p) => filters.ram.includes(p.ram))
  }

  // Price ranges
  if (filters.priceRanges.length > 0) {
    const ranges = PRICE_RANGES.filter((r) => filters.priceRanges.includes(r.label))
    results = results.filter((p) =>
      ranges.some((r) => p.price >= r.min && p.price < r.max)
    )
  }

  // Rating
  if (filters.minRating > 0) {
    results = results.filter((p) => p.rating >= filters.minRating)
  }

  // In stock
  if (filters.inStockOnly) {
    results = results.filter((p) => p.inStock)
  }

  // Sort
  switch (sortBy) {
    case 'priceLow':  results.sort((a, b) => a.price - b.price);           break
    case 'priceHigh': results.sort((a, b) => b.price - a.price);           break
    case 'rated':     results.sort((a, b) => b.rating - a.rating);         break
    case 'newest':    results.sort((a, b) => b.id.localeCompare(a.id));    break
    default: break // featured — original order
  }

  return results
}

// ── Pagination ────────────────────────────────────────────────────────────────
const PAGE_SIZE = 10

export default function SearchResults({ query = '' }) {
  const [filters, setFilters]       = useState(INITIAL_FILTERS)
  const [sortBy, setSortBy]         = useState('featured')
  const [page, setPage]             = useState(1)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    setPage(1)
  }, [])

  const handleClearAll = useCallback(() => {
    setFilters(INITIAL_FILTERS)
    setPage(1)
  }, [])

  const handleSort = useCallback((val) => {
    setSortBy(val)
    setPage(1)
  }, [])

  const filteredProducts = useMemo(
    () => applyFiltersAndSort(smartphones, query, filters, sortBy),
    [query, filters, sortBy]
  )

  const totalPages   = Math.ceil(filteredProducts.length / PAGE_SIZE)
  const pageProducts = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.storage.length > 0 ||
    filters.ram.length > 0 ||
    filters.priceRanges.length > 0 ||
    filters.minRating > 0 ||
    filters.inStockOnly

  return (
    <div className="max-w-[1500px] mx-auto px-3 sm:px-4 py-4">

      {/* ── Active filter chips ──────────────────────────────────────────────── */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mb-3">
          {[
            ...filters.brands.map((b)      => ({ key: 'brands',      value: b,    label: b })),
            ...filters.storage.map((s)     => ({ key: 'storage',     value: s,    label: s })),
            ...filters.ram.map((r)         => ({ key: 'ram',         value: r,    label: r + ' RAM' })),
            ...filters.priceRanges.map((p) => ({ key: 'priceRanges', value: p,    label: p })),
            ...(filters.minRating > 0
              ? [{ key: 'minRating', value: filters.minRating, label: `${filters.minRating}★ & above` }]
              : []),
            ...(filters.inStockOnly
              ? [{ key: 'inStockOnly', value: true, label: 'In Stock' }]
              : []),
          ].map((chip) => (
            <button
              key={`${chip.key}-${chip.value}`}
              onClick={() => {
                if (chip.key === 'minRating') handleFilterChange('minRating', 0)
                else if (chip.key === 'inStockOnly') handleFilterChange('inStockOnly', false)
                else handleFilterChange(chip.key, filters[chip.key].filter((v) => v !== chip.value))
              }}
              className="
                flex items-center gap-1
                bg-white border border-[#D5D9D9]
                text-xs text-[#0F1111]
                px-2.5 py-1 rounded-full
                hover:bg-[#F7F8F8] hover:border-[#909090]
                transition-colors
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007185]
              "
            >
              {chip.label}
              <svg className="w-3 h-3 text-[#565959]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          ))}
          <button
            onClick={handleClearAll}
            className="text-xs text-[#007185] hover:underline hover:text-[#C7511F] px-2 focus:outline-none"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="flex gap-4">

        {/* ── Sidebar — desktop (sticky) ─────────────────────────────────────── */}
        <div className="hidden lg:block w-60 xl:w-64 flex-shrink-0">
          <div className="sticky top-[108px] max-h-[calc(100vh-120px)] overflow-y-auto pr-1 scrollbar-hide">
            <FiltersSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearAll}
              resultCount={filteredProducts.length}
            />
          </div>
        </div>

        {/* ── Main results column ──────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0">

          {/* Mobile filter button */}
          <div className="lg:hidden mb-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="
                flex items-center gap-2
                border border-[#D5D9D9] bg-white
                text-sm text-[#0F1111]
                px-4 py-2 rounded-md
                hover:bg-[#F7F8F8]
                shadow-sm
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007185]
              "
            >
              {/* Filter icon */}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 10h10M10 16h4" />
              </svg>
              Filters
              {hasActiveFilters && (
                <span className="ml-1 bg-[#E31837] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {[filters.brands, filters.storage, filters.ram, filters.priceRanges]
                    .reduce((acc, arr) => acc + arr.length, 0) +
                    (filters.minRating > 0 ? 1 : 0) +
                    (filters.inStockOnly ? 1 : 0)}
                </span>
              )}
            </button>
          </div>

          {/* Sort bar */}
          <SortBar
            query={query}
            resultCount={filteredProducts.length}
            sortBy={sortBy}
            onSortChange={handleSort}
          />

          {/* Results list */}
          {pageProducts.length > 0 ? (
            <div className="bg-white mt-3 rounded-sm shadow-sm divide-y divide-gray-100">
              {pageProducts.map((product) => (
                <ProductResultCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            /* Empty state */
            <div className="bg-white mt-3 rounded-sm shadow-sm p-8 text-center">
              <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 5a6 6 0 110 12 6 6 0 010-12z" />
              </svg>
              <p className="text-[#565959] text-sm">
                No results for the selected filters.{' '}
                <button onClick={handleClearAll} className="text-[#007185] hover:underline hover:text-[#C7511F]">
                  Clear all filters
                </button>
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-1" role="navigation" aria-label="Pagination">
              <button
                onClick={() => { setPage((p) => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                disabled={page === 1}
                className="
                  px-3 py-1.5 text-sm rounded-md
                  border border-[#D5D9D9]
                  bg-white hover:bg-[#F7F8F8]
                  disabled:opacity-40 disabled:cursor-not-allowed
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007185]
                "
                aria-label="Previous page"
              >
                ‹ Prev
              </button>

              {Array.from({ length: totalPages }).map((_, i) => {
                const p = i + 1
                // Show first, last, current ±1, and ellipsis
                const show = p === 1 || p === totalPages || Math.abs(p - page) <= 1
                const ellipsisBefore = p === page - 2 && page > 3
                const ellipsisAfter  = p === page + 2 && page < totalPages - 2

                if (!show && !ellipsisBefore && !ellipsisAfter) return null
                if (ellipsisBefore || ellipsisAfter) {
                  return <span key={`e${p}`} className="px-2 text-[#565959] text-sm">…</span>
                }
                return (
                  <button
                    key={p}
                    onClick={() => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                    aria-label={`Page ${p}`}
                    aria-current={p === page ? 'page' : undefined}
                    className={`
                      min-w-[36px] py-1.5 text-sm rounded-md border
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007185]
                      transition-colors
                      ${p === page
                        ? 'bg-[#F0C040] border-[#F0A500] text-[#111] font-semibold'
                        : 'bg-white border-[#D5D9D9] text-[#0F1111] hover:bg-[#F7F8F8]'
                      }
                    `}
                  >
                    {p}
                  </button>
                )
              })}

              <button
                onClick={() => { setPage((p) => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                disabled={page === totalPages}
                className="
                  px-3 py-1.5 text-sm rounded-md
                  border border-[#D5D9D9]
                  bg-white hover:bg-[#F7F8F8]
                  disabled:opacity-40 disabled:cursor-not-allowed
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007185]
                "
                aria-label="Next page"
              >
                Next ›
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile filter drawer ─────────────────────────────────────────────── */}
      {drawerOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
            className="
              fixed top-0 left-0 h-full w-[300px] max-w-[85vw]
              bg-white z-50 shadow-2xl
              flex flex-col
              overflow-hidden
            "
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#232F3E]">
              <h2 className="text-white font-bold">Filters</h2>
              <button
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
                className="text-white hover:text-[#F0C040] transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-4 pb-6">
              <FiltersSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearAll={handleClearAll}
                resultCount={filteredProducts.length}
              />
            </div>
            {/* Sticky apply button */}
            <div className="px-4 py-3 border-t border-gray-200 bg-white">
              <button
                onClick={() => setDrawerOpen(false)}
                className="
                  w-full bg-[#F0C040] hover:bg-[#F3D079]
                  text-[#111] font-semibold text-sm
                  py-2.5 rounded-md
                  transition-colors
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C040]
                "
              >
                See {filteredProducts.length} results
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
