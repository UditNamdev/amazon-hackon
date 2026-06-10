import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const mobileLinks = [
  { label: 'Fresh', href: '/fresh' },
  { label: 'MX Player', href: '/mx-player' },
  { label: 'Sell', href: '/sell' },
  { label: 'Bestsellers', href: '/bestsellers' },
  { label: "Today's Deals", href: '/deals' },
  { label: 'Prime', href: '/prime' },
  { label: 'Mobiles', href: '/mobiles' },
  { label: 'New Releases', href: '/new-releases' },
  { label: 'Customer Service', href: '/customer-service' },
  { label: 'Amazon Pay', href: '/pay' },
  { label: 'Electronics', href: '/electronics' },
  { label: 'Home & Kitchen', href: '/home-kitchen' },
  { label: 'Fashion', href: '/fashion' },
]

export default function MobileMenu({ isOpen, onClose }) {
  const menuRef = useRef(null)

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose()
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, onClose])

  // Close on Escape key
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKey)
    }
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="
          fixed top-0 left-0 h-full w-72
          bg-white z-50 shadow-2xl
          flex flex-col
          overflow-y-auto
        "
      >
        {/* Header */}
        <div className="bg-[#232F3E] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* User icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
            <span className="text-white font-bold text-lg">Hello, Sign in</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="text-white hover:text-amazon-yellow transition-colors p-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Trending section */}
        <div className="px-4 py-2 border-b border-gray-200">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
            Trending
          </p>
          {mobileLinks.slice(0, 4).map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={onClose}
              className="
                block py-2.5 text-sm text-gray-800
                hover:text-amazon-blue hover:bg-gray-50
                rounded px-2 transition-colors
              "
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* All categories */}
        <div className="px-4 py-2 border-b border-gray-200">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
            Shop By Category
          </p>
          {mobileLinks.slice(4).map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={onClose}
              className="
                block py-2.5 text-sm text-gray-800
                hover:text-amazon-blue hover:bg-gray-50
                rounded px-2 transition-colors
              "
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Account section */}
        <div className="px-4 py-2">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
            Settings
          </p>
          <Link
            to="/account"
            onClick={onClose}
            className="block py-2.5 text-sm text-gray-800 hover:text-amazon-blue hover:bg-gray-50 rounded px-2 transition-colors"
          >
            Account &amp; Lists
          </Link>
          <Link
            to="/returns"
            onClick={onClose}
            className="block py-2.5 text-sm text-gray-800 hover:text-amazon-blue hover:bg-gray-50 rounded px-2 transition-colors"
          >
            Returns &amp; Orders
          </Link>
          <Link
            to="/cart"
            onClick={onClose}
            className="block py-2.5 text-sm text-gray-800 hover:text-amazon-blue hover:bg-gray-50 rounded px-2 transition-colors"
          >
            Cart
          </Link>
        </div>
      </div>
    </>
  )
}
