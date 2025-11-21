import { useState, useContext, useEffect } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { AuthContext } from '../context/AuthContext'
import { Search, RotateCcw } from 'lucide-react'

const BookForm = () => {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [depart, setDepart] = useState(null)

  const { filterFlights, flights } = useContext(AuthContext)

  const [departureCities, setDepartureCities] = useState([])
  const [arrivalCities, setArrivalCities] = useState([])

  useEffect(() => {
    if (flights && flights.length > 0) {
      const departCities = flights.map(f => f.depart_city)
      const arriveCities = flights.map(f => f.arrival_city)

      setDepartureCities([...new Set(departCities)].sort())
      setArrivalCities([...new Set(arriveCities)].sort())
    }
  }, [flights])

  const formatDepartDate = date => {
    if (!date) return ''

    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  const handleSubmit = async e => {
    e.preventDefault()

    const depart_city = from || ''
    const arrival_city = to || ''

    const date = formatDepartDate(depart)

    if (!depart_city && !arrival_city && !date) {
      alert('Please select at least one filter option.')
      return
    }

    await filterFlights(depart_city, arrival_city, date)
  }

  const handleReset = () => {
    setFrom('')
    setTo('')
    setDepart(null)
    filterFlights('', '', '')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-white border border-gray-200 rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col gap-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Departure City */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">From</label>
          <select
            value={from}
            onChange={e => setFrom(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white text-gray-700 appearance-none"
          >
            <option value="">Select Departure (Optional)</option>
            {departureCities.map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Arrival City */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">To</label>
          <select
            value={to}
            onChange={e => setTo(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white text-gray-700 appearance-none"
          >
            <option value="">Select Destination (Optional)</option>
            {arrivalCities.map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">
            Depart Date
          </label>
          <DatePicker
            selected={depart}
            onChange={date => setDepart(date)}
            placeholderText="Select date (Optional)"
            dateFormat="yyyy-MM-dd"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 text-gray-700 bg-white cursor-pointer"
          />
        </div>
      </div>

      {/* Button Group */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-2">
        <button
          type="submit"
          className="w-full sm:w-1/2 lg:w-1/4 py-3.5 flex items-center justify-center gap-2
                     bg-indigo-600 hover:bg-blue-500 text-white
                     font-bold tracking-wider rounded-xl transition shadow-xl
                     transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          <Search size={20} />
          Search Flights
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="w-full sm:w-1/2 lg:w-1/4 py-3.5 flex items-center justify-center gap-2
                     border border-gray-300 bg-white hover:bg-gray-300 text-gray-800
                     font-semibold rounded-xl transition shadow-md cursor-pointer"
        >
          <RotateCcw size={18} />
          Reset Filters
        </button>
      </div>
    </form>
  )
}

export default BookForm
