import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import NavLinks from '../components/NavLinks'
import SearchResults from '../components/SearchResults'

export default function ProductListing() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  return (
    <>
      {/* Navbar is shared — kept exactly as-is */}
      <Navbar />
      <NavLinks />

      <main className="min-h-screen bg-[#EAEDED]">
        {/* Breadcrumb */}
        <div className="max-w-[1500px] mx-auto px-3 sm:px-4 pt-3 pb-1">
          <nav aria-label="Breadcrumb" className="text-xs text-[#007185]">
            <ol className="flex items-center gap-1">
              <li>
                <a href="/" className="hover:underline hover:text-[#C7511F]">Home</a>
              </li>
              <li aria-hidden="true" className="text-[#565959]">›</li>
              <li>
                <a href="/mobiles" className="hover:underline hover:text-[#C7511F]">Mobiles & Smartphones</a>
              </li>
              {query && (
                <>
                  <li aria-hidden="true" className="text-[#565959]">›</li>
                  <li className="text-[#0F1111] font-medium truncate max-w-[200px]" aria-current="page">
                    "{query}"
                  </li>
                </>
              )}
            </ol>
          </nav>
        </div>

        {/* Main content */}
        <SearchResults query={query} />
      </main>
    </>
  )
}
