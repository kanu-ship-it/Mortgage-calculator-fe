import HeroCarousel from '../components/HeroCarousel'
import ItemCard from '../components/ItemCard'
import { heroSlides, propertyItems } from '../data/properties'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

export default function Apartment() {
  const [selectedBeds, setSelectedBeds] = useState<string>('All')
  const [selectedView, setSelectedView] = useState<string>('All')
  const [selectedPrice, setSelectedPrice] = useState<string>('All')
  const [page, setPage] = useState(1)
  const perPage = 6

  const apartmentTypes = [
    'All',
    '02 Bedroom Apartment',
    '03 Bedroom Apartment',
    '4 Bedroom Maisonettes',
    '5 Bedroom Penthouses'
  ]

  const views = [
    'All',
    'Ocean View',
    'Grand (Canal) view',
    'City View',
    'Marina View'
  ]

  const priceRanges = [
    'All',
    '$500,000 - $750,000',
    '$751,000 - $850,000',
    '$851,000 - $950,000',
    '$1M - others'
  ]

  const bedMap: { [key: string]: number } = {
    '02 Bedroom Apartment': 2,
    '03 Bedroom Apartment': 3,
    '4 Bedroom Maisonettes': 4,
    '5 Bedroom Penthouses': 5
  }

  const filtered = useMemo(() => {
    return propertyItems.filter((p) => {
      const bedMatch = selectedBeds === 'All' || p.beds === bedMap[selectedBeds]
      return bedMatch
    })
  }, [selectedBeds])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 mb-20">

        <section className='flex flex-col items-center justify-center mb-12  '>
        <div className="flex flex-col max-w-3xl text-center m-8 h-29.5 w-133.5 gap-4">
            <h1 className="text-3xl font-bold text-center mt-6">Apartments</h1>
            <p className='font-semibold'>All available apartments at the Louisville Residential Tower are now open for ownership. 
                Own a piece of the Crown of Eko Atlantic, where luxury living, iconic design, and breathtaking views come together.</p>
        </div>
        </section>

        <HeroCarousel slides={heroSlides} className="w-full max-w-5xl mx-auto h-72 sm:h-96" />

        <section className="mt-20">
          <div className="flex justify-center mb-8">
            <div className="flex gap-4 items-center bg-white rounded-full px-6 py-3 shadow-sm">
              {/* Apartment Type Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-2 text-gray-700 font-semibold hover:text-gray-900">
                  {selectedBeds || 'Apartment'}
                  <ChevronDown size={16} />
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                  {apartmentTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setSelectedBeds(type)
                        setPage(1)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm ${
                        selectedBeds === type
                          ? 'bg-[#E8D9B5] text-gray-900 font-semibold'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* View Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-2 text-gray-700 font-semibold hover:text-gray-900">
                  {selectedView === 'All' ? 'View' : selectedView}
                  <ChevronDown size={16} />
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                  {views.map((view) => (
                    <button
                      key={view}
                      onClick={() => setSelectedView(view)}
                      className={`w-full text-left px-4 py-2 text-sm ${
                        selectedView === view
                          ? 'bg-[#E8D9B5] text-gray-900 font-semibold'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {view}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-2 text-gray-700 font-semibold hover:text-gray-900">
                  {selectedPrice === 'All' ? 'Price range' : selectedPrice}
                  <ChevronDown size={16} />
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                  {priceRanges.map((range) => (
                    <button
                      key={range}
                      onClick={() => setSelectedPrice(range)}
                      className={`w-full text-left px-4 py-2 text-sm ${
                        selectedPrice === range
                          ? 'bg-[#E8D9B5] text-gray-900 font-semibold'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((it) => (
              <Link key={it.id} to={`/property/${it.id}`} title={it.title} className="block">
                <ItemCard
                  title={it.title}
                  price={it.price}
                  image={it.image}
                  floorLabel={it.floorLabel}
                />
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-2">
              

              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={`page-${i + 1}`}
                  onClick={() => setPage(i + 1)}
                  className={`w-8 h-8 flex items-center justify-center rounded-full ${
                    page === i + 1 ? 'bg-[#E8D9B5] text-black font-bold' : 'bg-white border text-gray-700'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

             
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
