import { Fragment } from 'react'
import { BRANDS, STORAGES, RAMS, PRICE_RANGES } from '../data/smartphones'

// ── Reusable collapsible section ─────────────────────────────────────────────
function FilterSection({ title, children }) {
  return (
    <div className="border-b border-gray-200 py-4">
      <h3 className="text-sm font-bold text-[#0F1111] mb-3">{title}</h3>
      {children}
    </div>
  )
}

// ── Checkbox row ─────────────────────────────────────────────────────────────
function CheckItem({ id, label, checked, onChange, count }) {
  return (
    <label
      htmlFor={id}
      className="flex items-center gap-2 py-0.5 cursor-pointer group"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="
          w-4 h-4 rounded-sm
          border-gray-400
          text-[#F0A500]
          accent-[#F0A500]
          cursor-pointer
          focus:ring-[#F0A500] focus:ring-offset-0
        "
      />
      <span className="text-sm text-[#0F1111] group-hover:text-[#C7511F] leading-tight">
        {label}
      </span>
      {count != null && (
        <span className="text-xs text-[#565959] ml-auto">({count})</span>
      )}
    </label>
  )
}

// ── Star rating filter ───────────────────────────────────────────────────────
function StarRow({ stars, checked, onChange }) {
  const id = `rating-${stars}`
  return (
    <label htmlFor={id} className="flex items-center gap-1.5 py-0.5 cursor-pointer group">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 rounded-sm accent-[#F0A500] cursor-pointer"
      />
      {/* Star visuals */}
      <span className="flex items-center gap-px" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((s) => (
          <svg key={s} viewBox="0 0 20 20" className={`w-3.5 h-3.5 ${s <= stars ? 'text-[#F0A500]' : 'text-gray-300'}`} fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.953 2.704c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.051 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69L9.049 2.927z" />
          </svg>
        ))}
      </span>
      <span className="text-sm text-[#007185] group-hover:underline">& Up</span>
    </label>
  )
}

// ── Main sidebar ─────────────────────────────────────────────────────────────
export default function FiltersSidebar({ filters, onFilterChange, onClearAll, resultCount }) {
  const toggle = (key, value) => {
    const current = filters[key]
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    onFilterChange(key, next)
  }

  const toggleRating = (stars) => {
    const current = filters.minRating
    onFilterChange('minRating', current === stars ? 0 : stars)
  }

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.storage.length > 0 ||
    filters.ram.length > 0 ||
    filters.priceRanges.length > 0 ||
    filters.minRating > 0 ||
    filters.inStockOnly

  return (
    <aside aria-label="Product filters" className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <h2 className="text-base font-bold text-[#0F1111]">
          Filters
        </h2>
        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline focus:outline-none"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Results count */}
      <p className="text-xs text-[#565959] pt-3 pb-1">
        {resultCount.toLocaleString('en-IN')} results
      </p>

      {/* Brand */}
      <FilterSection title="Brand">
        <div className="flex flex-col gap-1">
          {BRANDS.map((b) => (
            <CheckItem
              key={b}
              id={`brand-${b}`}
              label={b}
              checked={filters.brands.includes(b)}
              onChange={() => toggle('brands', b)}
            />
          ))}
        </div>
      </FilterSection>

      {/* Storage */}
      <FilterSection title="Storage Capacity">
        <div className="flex flex-col gap-1">
          {STORAGES.map((s) => (
            <CheckItem
              key={s}
              id={`storage-${s}`}
              label={s}
              checked={filters.storage.includes(s)}
              onChange={() => toggle('storage', s)}
            />
          ))}
        </div>
      </FilterSection>

      {/* RAM */}
      <FilterSection title="RAM">
        <div className="flex flex-col gap-1">
          {RAMS.map((r) => (
            <CheckItem
              key={r}
              id={`ram-${r}`}
              label={r}
              checked={filters.ram.includes(r)}
              onChange={() => toggle('ram', r)}
            />
          ))}
        </div>
      </FilterSection>

      {/* Price */}
      <FilterSection title="Price">
        <div className="flex flex-col gap-1">
          {PRICE_RANGES.map((range) => (
            <CheckItem
              key={range.label}
              id={`price-${range.label}`}
              label={range.label}
              checked={filters.priceRanges.includes(range.label)}
              onChange={() => toggle('priceRanges', range.label)}
            />
          ))}
        </div>
      </FilterSection>

      {/* Ratings */}
      <FilterSection title="Avg. Customer Review">
        <div className="flex flex-col gap-1">
          {[4, 3].map((stars) => (
            <StarRow
              key={stars}
              stars={stars}
              checked={filters.minRating === stars}
              onChange={() => toggleRating(stars)}
            />
          ))}
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability">
        <CheckItem
          id="instock"
          label="In Stock"
          checked={filters.inStockOnly}
          onChange={() => onFilterChange('inStockOnly', !filters.inStockOnly)}
        />
      </FilterSection>
    </aside>
  )
}
