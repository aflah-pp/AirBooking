import { useContext, useEffect, useState } from 'react'
import { RoomContext } from '../context/RoomContext'
import { Loader2, AlertTriangle, Home, Search, XCircle } from 'lucide-react'
import HotelCard from '../components/Hotel'

const debounce = (fn, delay) => {
  let timeout
  return (...args) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => fn(...args), delay)
  }
}

const Hotels = () => {
  const {
    getHotels,
    hotels: cachedHotels,
    loading: contextLoading,
    error,
  } = useContext(RoomContext)

  const [hotels, setHotels] = useState([])
  const [filteredHotels, setFilteredHotels] = useState([])

  const [localLoading, setLocalLoading] = useState(true)

  const [searchInput, setSearchInput] = useState('')
  const [finalSearch, setFinalSearch] = useState('')

  const applyDebounced = debounce(value => {
    setFinalSearch(value)
  }, 400)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLocalLoading(true)

      const data = await getHotels()
      if (!mounted) return

      let list = Array.isArray(data) ? data : cachedHotels

      setHotels(list)
      setFilteredHotels(list)
      setLocalLoading(false)
    }
    load()
    return () => {
      mounted = false
    }
  }, [getHotels, cachedHotels])

  const applyFilters = () => {
    if (!finalSearch.trim()) {
      setFilteredHotels(hotels)
      return
    }

    const term = finalSearch.toLowerCase()
    const result = hotels.filter(
      h =>
        h.name.toLowerCase().includes(term) ||
        h.location.toLowerCase().includes(term)
    )
    setFilteredHotels(result)
  }

  const resetFilters = () => {
    setSearchInput('')
    setFinalSearch('')
    setFilteredHotels(hotels)
  }

  const handleSearchChange = e => {
    setSearchInput(e.target.value)
    applyDebounced(e.target.value)
  }

  if (localLoading)
    return (
      <div className="min-h-[60vh] flex  mt-20 flex-col items-center justify-center bg-gray-50">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={36} />
        <p className="text-lg text-gray-700 font-medium">
          Fetching available hotels...
        </p>
      </div>
    )

  if (error)
    return (
      <div className="min-h-[60vh] mt-15 flex flex-col items-center justify-center bg-red-50 p-8 rounded-xl m-4 border border-red-200">
        <AlertTriangle className="text-red-500 mb-4" size={48} />
        <h2 className="text-xl font-semibold text-red-700 mb-2">
          Oops! Failed to load hotels.
        </h2>
        <p className="text-red-500 text-sm">Error details: {String(error)}</p>
        <p className="mt-4 text-sm text-red-500">
          Please check your connection and try refreshing the page.
        </p>
      </div>
    )

  return (
    <section className="py-12 bg-gray-900 mt-15 relative overflow-hidden">
      {/* HUGE HOTEL ICON IN BACKGROUND */}
      <div className="absolute inset-0 flex justify-center items-center opacity-10 pointer-events-none">
        <Home size={500} className="text-gray-600" />
      </div>

      <div className="relative container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl font-extrabold text-gray-50 mb-6 text-center tracking-tight">
          Explore Our Hotels
        </h2>

        {/* ---- filter UI ---- */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 mb-12 shadow-lg relative">
          <label className="text-gray-200 font-medium text-sm mb-2 block">
            Search by hotel name or location
          </label>

          <div className="flex gap-4 flex-col sm:flex-row">
            <div className="flex items-center border border-gray-600 bg-gray-700 rounded-lg px-3 w-full">
              <Search size={18} className="text-gray-400 mr-2" />
              <input
                type="text"
                className="w-full py-2 bg-transparent outline-none text-white placeholder-gray-400"
                placeholder="Enter hotel name or location..."
                value={searchInput}
                onChange={handleSearchChange}
              />
              {searchInput && (
                <XCircle
                  size={18}
                  className="text-gray-400 cursor-pointer hover:text-white transition"
                  onClick={() => resetFilters()}
                />
              )}
            </div>

            <button
              onClick={applyFilters}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition w-full sm:w-auto min-w-[120px]"
            >
              Apply Filters
            </button>

            <button
              onClick={resetFilters}
              className="bg-gray-600 text-gray-50 px-5 py-2 rounded-lg font-medium hover:bg-gray-500 transition w-full sm:w-auto min-w-[120px]"
            >
              Reset
            </button>
          </div>
        </div>

        {/* ---- hotel cards ---- */}
        {filteredHotels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 relative">
            {filteredHotels.map(h => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        ) : (
          <div className="min-h-[30vh] flex flex-col items-center justify-center text-center py-10 bg-gray-800 rounded-xl border border-gray-700 relative">
            <Home className="text-gray-500 mb-3" size={40} />
            <h3 className="text-xl font-bold text-gray-50">No hotels found</h3>
            <p className="text-gray-400 text-sm mt-1">
              Try adjusting your search or resetting filters.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Hotels
