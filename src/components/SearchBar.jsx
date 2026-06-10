import { useState } from 'react'

const categories = [
  'All',
  'Alexa Skills',
  'Amazon Devices',
  'Amazon Fresh',
  'Apps & Games',
  'Baby',
  'Beauty',
  'Books',
  'Car & Motorbike',
  'Clothing & Accessories',
  'Collectibles',
  'Computers',
  'Electronics',
  'Fashion',
  'Garden & Outdoors',
  'Gift Cards',
  'Grocery',
  'Health, Household & Personal Care',
  'Home & Kitchen',
  'Industrial & Scientific',
  'Jewellery',
  'Kindle Store',
  'Luggage & Bags',
  'Luxury Beauty',
  'Movies & TV Shows',
  'Music',
  'Musical Instruments',
  'Office Products',
  'Pet Supplies',
  'Shoes & Handbags',
  'Software',
  'Sports, Fitness & Outdoors',
  'Toys & Games',
  'Under ₹500',
  'Video Games',
  'Watches',
]

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      console.log(`Searching "${query}" in "${category}"`)
    }
  }

  return (
    <form
      onSubmit={handleSearch}
      className="flex flex-1 h-10 max-w-3xl"
      role="search"
      aria-label="Site search"
    >
      {/* Category dropdown */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label="Search category"
        className="
          hidden sm:flex items-center
          bg-[#F3F3F3] border-r border-gray-400
          text-[#555] text-sm
          rounded-l-md
          px-2 cursor-pointer
          hover:bg-[#e3e3e3]
          transition-colors
          max-w-[140px]
          min-w-[72px]
          appearance-none
          pl-3 pr-6
          bg-no-repeat
          bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2210%22%20height%3D%226%22%3E%3Cpath%20d%3D%22M0%200l5%206%205-6z%22%20fill%3D%22%23555%22%2F%3E%3C%2Fsvg%3E')]
          bg-[position:calc(100%-6px)_center]
          focus:outline-none
          h-full
        "
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Search input */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search Amazon.in"
        aria-label="Search Amazon.in"
        className="
          flex-1 h-full
          px-4 py-2
          text-sm text-black
          bg-white
          border-none
          focus:outline-none
          focus:ring-2 focus:ring-[#F0C040] focus:ring-inset
          sm:rounded-none rounded-l-md
          min-w-0
        "
      />

      {/* Search button */}
      <button
        type="submit"
        aria-label="Submit search"
        className="
          w-11 h-full
          bg-[#F0C040] hover:bg-[#F3D079]
          rounded-r-md
          flex items-center justify-center
          transition-colors
          focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#F0C040]
          flex-shrink-0
        "
      >
        {/* Magnifier icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-black"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="16.5" y1="16.5" x2="22" y2="22" />
        </svg>
      </button>
    </form>
  )
}
