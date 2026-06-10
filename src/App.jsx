import { Routes, Route } from 'react-router-dom'

// ── Page imports ──────────────────────────────────────────────────────────────
import ProductListing from './pages/ProductListing'

// ── Home page components (untouched) ─────────────────────────────────────────
import Navbar from './components/Navbar'
import NavLinks from './components/NavLinks'
import HeroCarousel from './components/HeroCarousel'
import CategoryGrid from './components/CategoryGrid'
import ProductSlider from './components/ProductSlider'
import {
  recentlyViewed,
  trendingDeals,
  electronics,
  laptops,
  gaming,
  appliances,
  fashion,
} from './data/products'

// ── Home page ─────────────────────────────────────────────────────────────────
function HomePage() {
  return (
    <>
      {/* Sticky top navigation (untouched) */}
      <Navbar />
      <NavLinks />

      <main>
        {/* Hero carousel (untouched) */}
        <HeroCarousel />

        {/* Category cards grid (untouched) */}
        <CategoryGrid />

        {/* Product slider sections (untouched) */}
        <div className="flex flex-col gap-3 mt-3">
          <ProductSlider
            title="Related To Items You've Viewed"
            products={recentlyViewed}
            seeMoreHref="/s?q=smartphones"
            seeMoreLabel="See more"
          />
          <ProductSlider
            title="Trending Deals"
            products={trendingDeals}
            seeMoreHref="/s?q=deals"
            seeMoreLabel="See all deals"
          />
          <ProductSlider
            title="Recommended For You"
            products={[...fashion, ...appliances.slice(0, 4)]}
            seeMoreHref="/s?q=recommended"
            seeMoreLabel="See more"
          />
          <ProductSlider
            title="Electronics Deals"
            products={[...electronics, ...laptops]}
            seeMoreHref="/s?q=electronics"
            seeMoreLabel="See all electronics"
          />
          <ProductSlider
            title="Gaming & Laptops"
            products={[...gaming, ...laptops]}
            seeMoreHref="/s?q=gaming"
            seeMoreLabel="See all gaming"
          />
          <ProductSlider
            title="Home Appliances"
            products={appliances}
            seeMoreHref="/s?q=appliances"
            seeMoreLabel="See all appliances"
          />
        </div>

        <div className="h-8" />
      </main>
    </>
  )
}

// ── Root router ───────────────────────────────────────────────────────────────
export default function App() {
  return (
    <Routes>
      <Route path="/"  element={<HomePage />} />
      <Route path="/s" element={<ProductListing />} />
      {/* Catch-all category routes → listing page */}
      <Route path="/mobiles"     element={<ProductListing />} />
      <Route path="/electronics" element={<ProductListing />} />
      <Route path="/deals"       element={<ProductListing />} />
      <Route path="/gaming"      element={<ProductListing />} />
      <Route path="/appliances"  element={<ProductListing />} />
    </Routes>
  )
}
