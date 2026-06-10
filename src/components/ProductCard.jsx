import { Link } from 'react-router-dom'

// ── Star rating renderer ──────────────────────────────────────────────────────
function Stars({ rating }) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    const filled = rating >= i
    const half = !filled && rating >= i - 0.5
    stars.push(
      <span key={i} className="relative inline-block w-[14px] h-[14px]" aria-hidden="true">
        {/* Empty star base */}
        <svg viewBox="0 0 20 20" className="absolute inset-0 w-full h-full text-gray-300" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.953 2.704c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.051 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69L9.049 2.927z" />
        </svg>
        {/* Filled / half overlay */}
        {(filled || half) && (
          <svg
            viewBox="0 0 20 20"
            className="absolute inset-0 w-full h-full text-[#F0A500]"
            fill="currentColor"
            style={half ? { clipPath: 'inset(0 50% 0 0)' } : {}}
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.953 2.704c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.051 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69L9.049 2.927z" />
          </svg>
        )}
      </span>
    )
  }
  return <span className="flex items-center gap-px">{stars}</span>
}

// ── Format number with commas (Indian style) ──────────────────────────────────
function formatINR(n) {
  return n.toLocaleString('en-IN')
}

// ── Badge chip ────────────────────────────────────────────────────────────────
const BADGE_STYLES = {
  'Best Seller': 'bg-[#E47911] text-white',
  "Amazon's Choice": 'bg-[#232F3E] text-white',
  'Limited Deal': 'bg-[#E31837] text-white',
  'New': 'bg-[#138808] text-white',
}

// ── Main component ────────────────────────────────────────────────────────────
export default function ProductCard({ product }) {
  const { title, image, price, oldPrice, discount, rating, reviews, prime, badge, href } = product

  return (
    <Link
      to={href}
      className="
        group
        flex flex-col
        bg-white
        rounded-sm
        /* fixed width so slider controls consistent sizing */
        w-[168px] sm:w-[190px] lg:w-[210px]
        flex-shrink-0
        overflow-hidden
        hover:shadow-lg
        transition-shadow duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007185] focus-visible:ring-offset-1
        cursor-pointer
        pb-3
      "
      aria-label={`${title} — ₹${formatINR(price)}`}
    >
      {/* ── Image ─────────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#F7F8F8] aspect-square">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="
            w-full h-full object-cover
            transition-transform duration-300
            group-hover:scale-105
          "
        />

        {/* Badge */}
        {badge && (
          <span
            className={`
              absolute top-0 left-0
              text-[10px] font-bold px-1.5 py-0.5
              ${BADGE_STYLES[badge] ?? 'bg-gray-600 text-white'}
            `}
          >
            {badge}
          </span>
        )}

        {/* Discount pill */}
        {discount && discount > 0 && (
          <span className="
            absolute bottom-1.5 right-1.5
            bg-[#E31837] text-white
            text-[10px] font-bold
            px-1.5 py-0.5 rounded-sm
          ">
            -{discount}%
          </span>
        )}
      </div>

      {/* ── Details ───────────────────────────────────────────────────────── */}
      <div className="px-2.5 pt-2 flex flex-col gap-1 flex-1">
        {/* Title — 2 line clamp */}
        <p className="
          text-[13px] leading-snug text-[#0F1111]
          line-clamp-2
          group-hover:text-[#C7511F]
          transition-colors duration-150
        ">
          {title}
        </p>

        {/* Stars + review count */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <Stars rating={rating} />
          <span className="text-[11px] text-[#007185] hover:text-[#C7511F]">
            {reviews.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Pricing */}
        <div className="mt-auto pt-1">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[13px] text-[#565959]">₹</span>
            <span className="text-[18px] font-semibold text-[#0F1111] leading-none">
              {formatINR(price)}
            </span>
          </div>
          {oldPrice && (
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <span className="text-[11px] text-[#565959]">
                M.R.P.:{' '}
                <span className="line-through">₹{formatINR(oldPrice)}</span>
              </span>
            </div>
          )}
        </div>

        {/* Prime badge */}
        {prime && (
          <div className="flex items-center gap-1 mt-0.5">
            {/* Prime logo — simplified text badge */}
            <span className="
              text-[10px] font-extrabold tracking-tight
              bg-[#00A8E1] text-white
              px-1.5 py-px rounded-sm
              leading-none
            ">
              prime
            </span>
            <span className="text-[10px] text-[#565959]">FREE Delivery</span>
          </div>
        )}
      </div>
    </Link>
  )
}
