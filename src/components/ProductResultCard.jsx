import { Link } from 'react-router-dom'

// ── Star renderer ─────────────────────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <span className="flex items-center gap-px" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = rating >= i
        const half   = !filled && rating >= i - 0.5
        return (
          <span key={i} className="relative inline-block w-[15px] h-[15px]">
            <svg viewBox="0 0 20 20" className="absolute inset-0 w-full h-full text-gray-300" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.953 2.704c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.051 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69L9.049 2.927z" />
            </svg>
            {(filled || half) && (
              <svg viewBox="0 0 20 20" className="absolute inset-0 w-full h-full text-[#F0A500]" fill="currentColor"
                style={half ? { clipPath: 'inset(0 50% 0 0)' } : {}}>
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.953 2.704c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.051 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69L9.049 2.927z" />
              </svg>
            )}
          </span>
        )
      })}
    </span>
  )
}

const fmt = (n) => n.toLocaleString('en-IN')

export default function ProductResultCard({ product }) {
  const {
    title, image, price, oldPrice, discount,
    rating, reviews, prime, sponsored,
    delivery, inStock, brand, storage, ram, href,
  } = product

  return (
    <article
      className="
        bg-white
        flex flex-col sm:flex-row
        gap-4
        p-4
        hover:shadow-md
        transition-shadow duration-200
        border-b border-gray-200
        last:border-b-0
        group
      "
    >
      {/* ── Image ───────────────────────────────────────────────────────────── */}
      <Link
        to={href}
        className="
          flex-shrink-0
          self-start
          w-full sm:w-44 lg:w-52
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007185]
        "
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="
          relative
          bg-[#F7F8F8]
          rounded-sm overflow-hidden
          aspect-square sm:aspect-auto sm:h-44 lg:h-52
        ">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Sponsored label */}
          {sponsored && (
            <span className="absolute bottom-1 left-1 text-[10px] text-[#565959] bg-white/90 px-1 rounded-sm leading-tight">
              Sponsored
            </span>
          )}
        </div>
      </Link>

      {/* ── Details ─────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Sponsored badge (top, text version) */}
        {sponsored && (
          <span className="text-[11px] text-[#565959] mb-0.5">Sponsored</span>
        )}

        {/* Title */}
        <Link to={href} className="focus:outline-none focus-visible:underline">
          <h3 className="
            text-[15px] sm:text-base
            text-[#0F1111]
            hover:text-[#C7511F]
            transition-colors duration-150
            line-clamp-3
            font-normal
            leading-snug
            mb-1
          ">
            {title}
          </h3>
        </Link>

        {/* Brand + specs */}
        <p className="text-xs text-[#565959] mb-2">
          {brand} &bull; {storage} &bull; {ram} RAM
        </p>

        {/* Stars + review count */}
        <div className="flex items-center gap-1.5 mb-2">
          <Stars rating={rating} />
          <span className="text-sm text-[#565959]">{rating.toFixed(1)}</span>
          <Link
            to={href}
            className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline"
          >
            {fmt(reviews)}
          </Link>
        </div>

        {/* Pricing block */}
        <div className="mb-2">
          {/* Discount badge */}
          {discount > 0 && (
            <span className="
              inline-block
              text-[11px] font-bold
              bg-[#E31837] text-white
              px-1.5 py-0.5
              rounded-sm
              mr-2
              mb-1
            ">
              -{discount}% Limited time deal
            </span>
          )}

          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-[22px] font-semibold text-[#0F1111] leading-none">
              ₹{fmt(price)}
            </span>
            {oldPrice && (
              <span className="text-sm text-[#565959]">
                M.R.P.: <span className="line-through">₹{fmt(oldPrice)}</span>
              </span>
            )}
          </div>
          <p className="text-xs text-[#565959] mt-0.5">Inclusive of all taxes</p>
        </div>

        {/* Prime + Delivery */}
        <div className="flex flex-col gap-0.5 mb-3">
          {prime && (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-extrabold bg-[#00A8E1] text-white px-1.5 py-px rounded-sm leading-none">
                prime
              </span>
              <span className="text-xs text-[#007600]">FREE delivery</span>
            </div>
          )}
          <p className="text-xs text-[#007600] font-medium">{delivery}</p>
          {inStock
            ? <p className="text-sm text-[#007600] font-medium mt-0.5">In stock</p>
            : <p className="text-sm text-[#E31837] font-medium mt-0.5">Out of stock</p>
          }
        </div>

        {/* Add to Cart */}
        <div className="mt-auto">
          <button
            aria-label={`Add ${title} to cart`}
            className="
              bg-[#F0C040] hover:bg-[#F3D079]
              text-[#111] text-sm font-normal
              px-4 py-2
              rounded-full
              border border-[#FCD200]/60
              shadow-sm hover:shadow
              transition-all duration-150
              focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C040] focus-visible:ring-offset-1
              whitespace-nowrap
            "
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}
