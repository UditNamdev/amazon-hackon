import { useRef, useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import SliderControls from './SliderControls'

// How many pixels to scroll per arrow click — roughly 3 cards worth
const SCROLL_AMOUNT = 630

export default function ProductSlider({ title, products, seeMoreHref, seeMoreLabel = 'See more' }) {
  const trackRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [isHovered, setIsHovered] = useState(false)

  // ── Sync arrow visibility with scroll position ────────────────────────────
  const syncArrows = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 4)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    syncArrows()
    el.addEventListener('scroll', syncArrows, { passive: true })
    // Also sync on resize
    const ro = new ResizeObserver(syncArrows)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', syncArrows)
      ro.disconnect()
    }
  }, [syncArrows])

  // ── Scroll handlers ───────────────────────────────────────────────────────
  const scrollLeft = () => {
    trackRef.current?.scrollBy({ left: -SCROLL_AMOUNT, behavior: 'smooth' })
  }
  const scrollRight = () => {
    trackRef.current?.scrollBy({ left: SCROLL_AMOUNT, behavior: 'smooth' })
  }

  // ── Touch swipe support ───────────────────────────────────────────────────
  const touchStartX = useRef(null)
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 40) {
      trackRef.current?.scrollBy({ left: delta * 2, behavior: 'smooth' })
    }
    touchStartX.current = null
  }

  // Arrows visible when hovered OR focussed inside
  const showArrows = isHovered

  return (
    <section
      aria-label={title}
      className="bg-white pt-4 pb-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setIsHovered(false)
      }}
    >
      <div className="max-w-[1500px] mx-auto px-3 sm:px-4">
        {/* ── Header ───────────────────────────────────────────────────────── */}
        <div className="flex items-end justify-between mb-3">
          <h2 className="text-[21px] font-bold text-[#0F1111] leading-tight">
            {title}
          </h2>
          {seeMoreHref && (
            <Link
              to={seeMoreHref}
              className="
                text-sm text-[#007185]
                hover:text-[#C7511F] hover:underline
                transition-colors duration-150
                whitespace-nowrap ml-4
                focus:outline-none focus-visible:underline
              "
            >
              {seeMoreLabel} &rsaquo;
            </Link>
          )}
        </div>

        {/* ── Slider container ─────────────────────────────────────────────── */}
        <div className="relative">
          {/* Left arrow */}
          <SliderControls
            direction="left"
            onClick={scrollLeft}
            visible={showArrows && canScrollLeft}
          />

          {/* Scrollable track */}
          <div
            ref={trackRef}
            role="list"
            aria-label={`${title} products`}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="
              flex gap-2.5
              overflow-x-auto
              scrollbar-hide
              scroll-smooth
              pb-2
            "
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                role="listitem"
                style={{ scrollSnapAlign: 'start' }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <SliderControls
            direction="right"
            onClick={scrollRight}
            visible={showArrows && canScrollRight}
          />
        </div>

        {/* ── Divider ───────────────────────────────────────────────────────── */}
        <div className="border-t border-gray-100 mt-2" />
      </div>
    </section>
  )
}
