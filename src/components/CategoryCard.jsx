import { Link } from 'react-router-dom'

// ── Sign-in card variant ──────────────────────────────────────────────────────
function SignInCard({ title, href, items }) {
  return (
    <article
      className="
        bg-white rounded-sm shadow-sm
        hover:shadow-md transition-shadow duration-200
        p-4 flex flex-col
        h-full
      "
    >
      {/* Title */}
      <h3 className="text-[17px] font-bold text-[#0F1111] leading-tight mb-4 whitespace-pre-line">
        {title}
      </h3>

      {/* Promo image */}
      <div className="flex-1 mb-4 overflow-hidden rounded-sm">
        <img
          src={items[0].image}
          alt={items[0].caption}
          loading="lazy"
          className="
            w-full h-48 object-cover
            transition-transform duration-300
            hover:scale-105
          "
        />
      </div>

      {/* CTA button */}
      <Link
        to={href}
        className="
          block w-full text-center
          bg-[#F0C040] hover:bg-[#F3D079]
          text-[#111] font-semibold
          text-sm py-2.5 px-4
          rounded-sm
          transition-colors duration-200
          mb-3
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C040] focus-visible:ring-offset-1
        "
        aria-label="Sign in to your Amazon account"
      >
        Sign In
      </Link>

      <p className="text-xs text-[#007185] text-center">
        New customer?{' '}
        <Link to="/register" className="underline hover:text-[#C7511F]">
          Start here
        </Link>
      </p>
    </article>
  )
}

// ── Standard category card ────────────────────────────────────────────────────
export default function CategoryCard({ title, href, items, seeMoreLabel, isSignIn }) {
  if (isSignIn) {
    return <SignInCard title={title} href={href} items={items} seeMoreLabel={seeMoreLabel} />
  }

  // Limit to max 4 items
  const displayItems = items.slice(0, 4)
  // Decide grid layout
  const count = displayItems.length
  const gridCols = count === 2 ? 'grid-cols-2' : count === 3 ? 'grid-cols-3' : 'grid-cols-2'

  return (
    <article
      className="
        bg-white rounded-sm shadow-sm
        hover:shadow-md transition-shadow duration-200
        p-4 flex flex-col
        h-full
        group
      "
    >
      {/* Title */}
      <h3 className="text-[17px] font-bold text-[#0F1111] leading-tight mb-3 whitespace-pre-line">
        {title}
      </h3>

      {/* Image grid */}
      <div className={`grid ${gridCols} gap-2 flex-1`}>
        {displayItems.map((item, idx) => (
          <Link
            key={idx}
            to={href}
            className="flex flex-col gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007185]"
            tabIndex={-1}
            aria-hidden="true"
          >
            <div className="overflow-hidden rounded-sm bg-[#F7F8F8]">
              <img
                src={item.image}
                alt={item.caption}
                loading="lazy"
                className="
                  w-full h-24 object-cover
                  transition-transform duration-300
                  group-hover:scale-105
                "
              />
            </div>
            <span className="text-[11px] text-[#565959] leading-tight line-clamp-2">
              {item.caption}
            </span>
          </Link>
        ))}
      </div>

      {/* See more link */}
      {seeMoreLabel && (
        <Link
          to={href}
          className="
            mt-4 block
            text-sm text-[#007185]
            hover:text-[#C7511F] hover:underline
            transition-colors duration-150
            focus:outline-none focus-visible:underline
          "
          aria-label={`${seeMoreLabel} in ${title.replace('\n', ' ')}`}
        >
          {seeMoreLabel}
        </Link>
      )}
    </article>
  )
}
