import { useState } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from './SearchBar'
import MobileMenu from './MobileMenu'

// ─── Icon helpers ────────────────────────────────────────────────────────────

function LocationPinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 mt-3 text-white flex-shrink-0"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7zm0 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8 text-white"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M2.25 3h1.386c.51 0 .955.343 1.087.836l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75M7.5 14.25L5.106 5.272A1.125 1.125 0 004.02 4.5H2.25m5.25 9.75h10.125c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H9a1.125 1.125 0 00-1.125 1.125v3.375m0 0V14.25m0-4.875h6.375" />
    </svg>
  )
}

function FlagIN() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 30 20"
      className="w-6 h-4 flex-shrink-0"
      aria-label="Indian flag"
      role="img"
    >
      <rect width="30" height="20" fill="#FF9933" />
      <rect y="6.67" width="30" height="6.67" fill="#fff" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.5" fill="none" stroke="#000080" strokeWidth="0.6" />
      {/* Ashoka chakra spokes – simplified */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180
        return (
          <line
            key={i}
            x1={15}
            y1={10}
            x2={15 + 2.5 * Math.cos(angle)}
            y2={10 + 2.5 * Math.sin(angle)}
            stroke="#000080"
            strokeWidth="0.3"
          />
        )
      })}
    </svg>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartCount] = useState(0)

  return (
    <>
      <header
        className="
          bg-[#131921]
          sticky top-0 z-50
          w-full
        "
      >
        <div
          className="
            flex items-center
            px-3 sm:px-4
            py-2 gap-2
            max-w-[1500px] mx-auto
            h-[60px]
          "
        >
          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="
              lg:hidden
              flex flex-col justify-center items-center
              w-8 h-8 gap-1
              text-white
              hover:outline hover:outline-1 hover:outline-white
              rounded-sm transition-all p-1
            "
          >
            <span className="block w-5 h-0.5 bg-white" />
            <span className="block w-5 h-0.5 bg-white" />
            <span className="block w-5 h-0.5 bg-white" />
          </button>

          {/* ── Logo ── */}
          <Link
            to="/"
            aria-label="Amazon India home"
            className="
              flex-shrink-0
              hover:outline hover:outline-1 hover:outline-white
              rounded-sm transition-all
              p-1
            "
          >
            {/* Amazon wordmark SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 120 38"
              className="w-24 h-auto"
              aria-hidden="true"
            >
              {/* "amazon" text */}
              <text
                x="2"
                y="22"
                fontFamily="Arial, sans-serif"
                fontWeight="bold"
                fontSize="22"
                fill="white"
              >
                amazon
              </text>
              {/* Arrow / smile */}
              <path
                d="M8 28 Q38 36 68 28"
                stroke="#F0A500"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <polygon points="66,25 72,28 66,32" fill="#F0A500" />
              {/* ".in" */}
              <text
                x="72"
                y="22"
                fontFamily="Arial, sans-serif"
                fontSize="12"
                fill="white"
              >
                .in
              </text>
            </svg>
          </Link>

          {/* ── Delivery location (hidden on small screens) ── */}
          <Link
            to="/location"
            className="
              hidden md:flex items-start gap-1
              text-white
              hover:outline hover:outline-1 hover:outline-white
              rounded-sm transition-all
              px-2 py-1 h-full
              flex-shrink-0
              max-w-[140px]
            "
            aria-label="Update delivery location"
          >
            <LocationPinIcon />
            <div className="flex flex-col leading-tight mt-1">
              <span className="text-[11px] text-[#CCCCCC]">Deliver to</span>
              <span className="text-[13px] font-bold text-white whitespace-nowrap">
                India
              </span>
            </div>
          </Link>

          {/* ── Search bar ── */}
          <div className="flex-1 min-w-0">
            <SearchBar />
          </div>

          {/* ── Right section ── */}
          <div className="flex items-center gap-1 flex-shrink-0">

            {/* Language selector */}
            <button
              aria-label="Change language"
              className="
                hidden lg:flex items-center gap-1
                text-white text-sm
                hover:outline hover:outline-1 hover:outline-white
                rounded-sm transition-all
                px-2 py-1 h-full
              "
            >
              <FlagIN />
              <span className="font-bold text-sm">EN</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </button>

            {/* Sign In / Account & Lists */}
            <Link
              to="/account"
              className="
                hidden sm:flex flex-col
                text-white text-sm
                hover:outline hover:outline-1 hover:outline-white
                rounded-sm transition-all
                px-2 py-1
                leading-tight
                group
              "
              aria-label="Account and Lists"
            >
              <span className="text-[11px] text-[#CCCCCC] group-hover:text-white transition-colors">
                Hello, sign in
              </span>
              <span className="font-bold text-[13px] flex items-center gap-0.5 whitespace-nowrap">
                Account &amp; Lists
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3 w-3 mt-0.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </span>
            </Link>

            {/* Returns & Orders */}
            <Link
              to="/returns"
              className="
                hidden md:flex flex-col
                text-white text-sm
                hover:outline hover:outline-1 hover:outline-white
                rounded-sm transition-all
                px-2 py-1
                leading-tight
                whitespace-nowrap
              "
              aria-label="Returns and Orders"
            >
              <span className="text-[11px] text-[#CCCCCC]">Returns</span>
              <span className="font-bold text-[13px]">&amp; Orders</span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label={`Cart, ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
              className="
                flex items-end gap-1
                text-white
                hover:outline hover:outline-1 hover:outline-white
                rounded-sm transition-all
                px-2 py-1
                relative
              "
            >
              <div className="relative">
                <CartIcon />
                {/* Cart count badge */}
                <span
                  aria-hidden="true"
                  className="
                    absolute -top-1 left-[18px]
                    min-w-[18px] h-[18px]
                    bg-[#F08804] text-white
                    text-xs font-bold
                    rounded-full
                    flex items-center justify-center
                    px-0.5
                  "
                >
                  {cartCount}
                </span>
              </div>
              <span className="hidden sm:block font-bold text-[13px] pb-0.5">Cart</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile drawer menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  )
}
