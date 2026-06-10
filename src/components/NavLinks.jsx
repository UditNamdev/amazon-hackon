import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'All', href: '/all', icon: true },
  { label: 'Fresh', href: '/fresh' },
  { label: 'MX Player', href: '/mx-player' },
  { label: 'Sell', href: '/sell' },
  { label: 'Bestsellers', href: '/bestsellers' },
  { label: "Today's Deals", href: '/deals' },
  { label: 'Prime', href: '/prime', prime: true },
  { label: 'Mobiles', href: '/mobiles' },
  { label: 'New Releases', href: '/new-releases' },
  { label: 'Customer Service', href: '/customer-service' },
  { label: 'Amazon Pay', href: '/pay' },
  { label: 'Electronics', href: '/electronics' },
  { label: 'Home & Kitchen', href: '/home-kitchen' },
  { label: 'Fashion', href: '/fashion' },
]

export default function NavLinks() {
  const location = useLocation()

  return (
    <nav
      aria-label="Secondary navigation"
      className="
        bg-[#232F3E]
        sticky top-[60px] z-40
      "
    >
      <div className="flex items-center overflow-x-auto scrollbar-hide">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            to={link.href}
            className={`
              flex items-center gap-1.5
              whitespace-nowrap
              px-3 py-2.5
              text-sm font-normal text-white
              hover:outline hover:outline-1 hover:outline-white
              rounded-sm
              transition-all
              ${location.pathname === link.href ? 'outline outline-1 outline-white' : ''}
            `}
          >
            {/* Hamburger icon for "All" */}
            {link.icon && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}

            {/* Prime badge */}
            {link.prime ? (
              <span className="flex items-center gap-0.5">
                <span className="text-white">Prime</span>
              </span>
            ) : (
              link.label
            )}
          </Link>
        ))}
      </div>
    </nav>
  )
}
