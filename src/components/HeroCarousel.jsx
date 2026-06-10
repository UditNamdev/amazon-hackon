import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { banners } from '../data/banners'

// ── Arrow button ──────────────────────────────────────────────────────────────
function ArrowBtn({ direction, onClick }) {
  const isLeft = direction === 'left'
  return (
    <button
      onClick={onClick}
      aria-label={isLeft ? 'Previous banner' : 'Next banner'}
      className={`
        absolute top-1/2 -translate-y-1/2 z-20
        ${isLeft ? 'left-0' : 'right-0'}
        w-10 sm:w-14 h-16 sm:h-24
        bg-white/10 hover:bg-white/25
        backdrop-blur-sm
        flex items-center justify-center
        transition-all duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-white
        group
      `}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 sm:h-8 sm:w-8 text-white drop-shadow"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d={isLeft ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
        />
      </svg>
    </button>
  )
}

// ── Dot indicator ─────────────────────────────────────────────────────────────
function Dots({ total, active, onSelect }) {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2" role="tablist" aria-label="Banner navigation">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === active}
          aria-label={`Go to banner ${i + 1}`}
          onClick={() => onSelect(i)}
          className={`
            rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white
            ${i === active
              ? 'w-6 h-2.5 bg-white'
              : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'}
          `}
        />
      ))}
    </div>
  )
}

// ── Main carousel ─────────────────────────────────────────────────────────────
export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const intervalRef = useRef(null)
  const total = banners.length

  const goTo = useCallback((index) => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrent((index + total) % total)
    setTimeout(() => setIsTransitioning(false), 500)
  }, [isTransitioning, total])

  const prev = useCallback(() => goTo(current - 1), [current, goTo])
  const next = useCallback(() => goTo(current + 1), [current, goTo])

  // Auto-advance every 5 s
  useEffect(() => {
    if (paused) return
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % total)
    }, 5000)
    return () => clearInterval(intervalRef.current)
  }, [paused, total])

  // Keyboard support
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  const banner = banners[current]

  return (
    <section
      aria-label="Promotional banners"
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden select-none"
      style={{ background: `linear-gradient(135deg, ${banner.bgFrom}, ${banner.bgTo})` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {/* ── Slide track ──────────────────────────────────────────────────────── */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
        aria-live="polite"
      >
        {banners.map((b, i) => (
          <div
            key={b.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}: ${b.title}`}
            aria-hidden={i !== current}
            className="min-w-full relative"
            style={{
              background: `linear-gradient(135deg, ${b.bgFrom}, ${b.bgTo})`,
            }}
          >
            {/* Background image */}
            <img
              src={b.image}
              alt=""
              aria-hidden="true"
              loading={i === 0 ? 'eager' : 'lazy'}
              className="
                absolute inset-0 w-full h-full object-cover
                opacity-40
              "
            />

            {/* Content overlay */}
            <div
              className="
                relative z-10
                flex flex-col sm:flex-row items-center justify-between
                max-w-[1400px] mx-auto
                px-8 sm:px-16 lg:px-24
                py-12 sm:py-16 lg:py-20
                min-h-[320px] sm:min-h-[420px] lg:min-h-[500px]
                gap-8
              "
            >
              {/* Text block */}
              <div className="flex-1 text-left max-w-lg">
                {/* Badge */}
                <span
                  className="
                    inline-block px-3 py-1 rounded-full
                    text-white text-xs font-bold uppercase tracking-widest
                    mb-4
                  "
                  style={{ backgroundColor: b.badgeColor }}
                >
                  {b.badge}
                </span>

                <h2
                  className="
                    text-3xl sm:text-4xl lg:text-5xl
                    font-extrabold text-white
                    leading-tight mb-4
                    drop-shadow-lg
                  "
                >
                  {b.title}
                </h2>

                <p
                  className="
                    text-sm sm:text-base lg:text-lg
                    text-white/80 mb-6
                    max-w-sm
                  "
                >
                  {b.subtitle}
                </p>

                <Link
                  to={b.href}
                  className="
                    inline-block
                    bg-[#F0C040] hover:bg-[#F3D079]
                    text-[#111] font-bold
                    text-sm sm:text-base
                    px-6 py-3 rounded-sm
                    transition-all duration-200
                    shadow-lg hover:shadow-xl hover:-translate-y-0.5
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C040] focus-visible:ring-offset-2
                  "
                  style={{ color: b.accent === '#F0C040' ? '#111' : '#111' }}
                >
                  {b.cta}
                </Link>
              </div>

              {/* Decorative right image (desktop only) */}
              <div
                className="
                  hidden sm:block
                  flex-shrink-0 w-64 lg:w-96
                  rounded-xl overflow-hidden
                  shadow-2xl
                  ring-2 ring-white/10
                "
              >
                <img
                  src={b.image}
                  alt={b.title}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="w-full h-48 lg:h-64 object-cover"
                />
              </div>
            </div>

            {/* Bottom gradient fade — exactly like Amazon */}
            <div
              className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, transparent, rgba(234,237,237,0.85))',
              }}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>

      {/* ── Navigation arrows ─────────────────────────────────────────────────── */}
      <ArrowBtn direction="left" onClick={prev} />
      <ArrowBtn direction="right" onClick={next} />

      {/* ── Dot indicators ────────────────────────────────────────────────────── */}
      <Dots total={total} active={current} onSelect={goTo} />
    </section>
  )
}
