// Arrow button used by ProductSlider — exported separately so it can be
// independently tested or re-used.

export default function SliderControls({ direction, onClick, visible }) {
  const isLeft = direction === 'left'

  return (
    <button
      onClick={onClick}
      aria-label={isLeft ? 'Scroll left' : 'Scroll right'}
      className={`
        absolute top-0 bottom-0
        ${isLeft ? 'left-0' : 'right-0'}
        z-10
        w-10 sm:w-12
        flex items-center justify-center
        /* gradient backing so cards beneath aren't fully hidden */
        ${isLeft
          ? 'bg-gradient-to-r from-white/95 to-transparent'
          : 'bg-gradient-to-l from-white/95 to-transparent'}
        transition-opacity duration-200
        ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007185]
        group
      `}
      tabIndex={visible ? 0 : -1}
    >
      <span className="
        flex items-center justify-center
        w-8 h-8
        rounded-full
        bg-white
        shadow-md
        border border-gray-200
        group-hover:shadow-lg group-hover:border-gray-400
        transition-all duration-150
      ">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 text-[#0F1111]"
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
      </span>
    </button>
  )
}
