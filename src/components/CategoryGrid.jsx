import CategoryCard from './CategoryCard'
import { categories } from '../data/categories'

export default function CategoryGrid() {
  return (
    <section
      aria-label="Shop by category"
      className="
        max-w-[1500px] mx-auto
        px-3 sm:px-4
        py-4
        /* Overlap the carousel's bottom gradient fade */
        -mt-10 relative z-10
      "
    >
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-3 sm:gap-4
        "
      >
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            title={cat.title}
            href={cat.href}
            items={cat.items}
            seeMoreLabel={cat.seeMoreLabel}
            isSignIn={cat.isSignIn}
          />
        ))}
      </div>
    </section>
  )
}
