import { SORT_OPTIONS } from '../data/smartphones'

export default function SortBar({ query, resultCount, sortBy, onSortChange }) {
  return (
    <div className="
      flex flex-col sm:flex-row sm:items-center sm:justify-between
      gap-2
      bg-[#EAEDED]
      px-4 py-2.5
      border-b border-gray-300
    ">
      {/* Left — result info */}
      <div className="min-w-0">
        <p className="text-sm text-[#0F1111] truncate">
          {query
            ? <>1–{Math.min(resultCount, 24)} of{' '}
                <strong>{resultCount.toLocaleString('en-IN')}</strong> results for{' '}
                <span className="text-[#C7511F] font-semibold">"{query}"</span>
              </>
            : <>Showing{' '}
                <strong>{resultCount.toLocaleString('en-IN')}</strong> results
              </>
          }
        </p>
      </div>

      {/* Right — sort dropdown */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <label
          htmlFor="sort-select"
          className="text-sm text-[#0F1111] whitespace-nowrap font-medium"
        >
          Sort by:
        </label>
        <div className="relative">
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="
              appearance-none
              bg-white
              border border-[#D5D9D9]
              rounded-md
              text-sm text-[#0F1111]
              pl-3 pr-8 py-1.5
              shadow-sm
              hover:bg-[#F7F8F8] hover:border-[#909090]
              focus:outline-none focus:ring-2 focus:ring-[#007185] focus:border-[#007185]
              cursor-pointer
              min-w-[160px]
            "
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {/* Chevron */}
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2">
            <svg className="w-4 h-4 text-[#565959]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  )
}
