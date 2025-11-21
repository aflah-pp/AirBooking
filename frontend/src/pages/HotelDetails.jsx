import { useEffect, useState, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { RoomContext } from '../context/RoomContext'
import { Loader2, MapPin, Calendar, ChevronLeft, Bed, Info } from 'lucide-react'
import RoomCard from '../components/RoomCard'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'

// Calculate nights between dates
const nightsBetween = (start, end) => {
  if (!start || !end) return 0
  const s = new Date(start)
  const e = new Date(end)
  s.setHours(0, 0, 0, 0)
  e.setHours(0, 0, 0, 0)
  const diff = (e - s) / (1000 * 60 * 60 * 24)
  return diff > 0 ? diff : 0
}

const TAX_PERCENT = 0.18

const HotelDetail = () => {
  const { id } = useParams()
  const { getRooms, getHotels, reserveRoom, reservedDate } =
    useContext(RoomContext)

  const [hotel, setHotel] = useState(null)
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedRoom, setSelectedRoom] = useState(null)

  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
  const [resLoading, setResLoading] = useState(false)
  const [resError, setResError] = useState(null)
  const [resSuccess, setResSuccess] = useState(null)
  const [disabledDates, setDisabledDates] = useState([])

  // Load hotel and rooms
  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      const hotels = await getHotels()
      let found = Array.isArray(hotels)
        ? hotels.find(h => String(h.id) === String(id))
        : null
      if (found) found = { ...found, description: found.description }
      if (mounted)
        setHotel(
          found ?? {
            id,
            name: 'Hotel',
            location: 'Unknown',
            description: found?.description,
          }
        )
      const r = await getRooms(id)
      if (mounted && Array.isArray(r)) setRooms(r)
      if (mounted) setLoading(false)
    }
    load()
    return () => {
      mounted = false
    }
  }, [id, getRooms, getHotels])

  // Fetch booked dates for selected room
  useEffect(() => {
    const fetchBookedDates = async () => {
      if (!selectedRoom) return
      try {
        const res = await reservedDate(selectedRoom.id)
        const dates = []

        res.data.booked_dates.forEach(({ start_date, end_date }) => {
          let current = new Date(start_date)
          const end = new Date(end_date)
          while (current <= end) {
            dates.push(new Date(current))
            current.setDate(current.getDate() + 1)
          }
        })

        setDisabledDates(dates)
      } catch (err) {
        console.error('Failed to fetch booked dates', err)
        setDisabledDates([])
      }
    }
    fetchBookedDates()
  }, [selectedRoom])

  const handleSelectRoom = room => {
    setSelectedRoom(room)
    setStartDate(null)
    setEndDate(null)
    setDisabledDates([])
    setResError(null)
    setResSuccess(null)
    document
      .getElementById('reservation-panel')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const computedNights = nightsBetween(startDate, endDate)
  const pricePerNight = selectedRoom ? parseFloat(selectedRoom.price || 0) : 0
  const subtotal = pricePerNight * computedNights
  const tax = subtotal * TAX_PERCENT
  const total = subtotal + tax
  const formatDate = date => {
    if (!date) return null
    const d = new Date(date)
    const month = `${d.getMonth() + 1}`.padStart(2, '0')
    const day = `${d.getDate()}`.padStart(2, '0')
    const year = d.getFullYear()
    return `${year}-${month}-${day}`
  }

  const handleReserve = async () => {
    setResError(null)
    setResSuccess(null)

    if (!selectedRoom) return setResError('Select a room first')
    if (!startDate || !endDate) return setResError('Pick start and end date')
    if (computedNights <= 0)
      return setResError('End date must be after start date')

    // Check if any selected date is in disabledDates
    const selectedRange = []
    let temp = new Date(startDate)
    while (temp <= endDate) {
      selectedRange.push(temp.toDateString())
      temp.setDate(temp.getDate() + 1)
    }

    const overlap = selectedRange.some(d =>
      disabledDates.some(dd => dd.toDateString() === d)
    )
    if (overlap) return setResError('Selected dates are unavailable')

    try {
      setResLoading(true)
      const res = await reserveRoom(
        selectedRoom.id,
        formatDate(startDate),
        formatDate(endDate),
        id
      )
      if (res?.id || res?.success) {
        setResSuccess(
          'Reservation successful! Confirmation sent to your email.'
        )
        setStartDate(null)
        setEndDate(null)
      } else {
        setResError(res?.error || res?.message || 'Reservation failed')
      }
    } catch (err) {
      setResError(
        err?.response?.data?.error || 'Reservation failed. Please try again.'
      )
    } finally {
      setResLoading(false)
    }
  }

  if (loading)
    return (
      <div className="min-h-[80vh] grid place-items-center mt-15 bg-gray-50">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    )

  return (
    <section className="py-12 mt-20 bg-gray-800 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <Link
          to="/hotels"
          className="flex items-center text-white hover:text-blue-800 mb-6 font-medium transition"
        >
          <ChevronLeft size={20} className="mr-1" /> Back to Hotels
        </Link>

        {/* Hotel Info */}
        <div className="bg-gray-100 p-6 md:p-8 rounded-xl shadow-lg mb-8 border border-gray-100">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            {hotel?.name.toUpperCase() ?? 'Hotel'}
          </h1>
          <p className="text-lg text-gray-600 flex items-center mb-4">
            <MapPin size={18} className="mr-2 text-blue-500" />
            {hotel?.location ?? 'Location not available'}
          </p>
          <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2 flex items-center">
            <Info size={20} className="mr-2 text-blue-500" /> About this Hotel
          </h2>
          <p className="text-gray-600 leading-relaxed border-l-4 border-blue-200 pl-4 py-1 bg-blue-50/50 rounded-r-md">
            {hotel?.description ?? 'No description available.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Rooms */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-100 mb-5 flex items-center">
              <Bed size={24} className="mr-2 text-blue-600" /> Available Rooms
            </h2>
            <div className="flex flex-col gap-5">
              {rooms.length > 0 ? (
                rooms.map(r => (
                  <RoomCard
                    key={r.id}
                    room={r}
                    onSelect={handleSelectRoom}
                    isSelected={selectedRoom?.id === r.id}
                  />
                ))
              ) : (
                <div className="text-center p-10 bg-white rounded-xl shadow border border-gray-100 text-gray-500">
                  No rooms currently available.
                </div>
              )}
            </div>
          </div>

          {/* Reservation Panel */}
          <aside
            id="reservation-panel"
            className="lg:col-span-1 sticky top-6 self-start"
          >
            <div className="bg-white border rounded-xl p-6 shadow-xl border-t-4 border-blue-600">
              <h3 className="font-extrabold text-2xl text-gray-800 mb-4">
                Book Your Stay
              </h3>

              {!selectedRoom ? (
                <div className="text-center p-6 border-2 border-dashed border-blue-300 rounded-lg bg-blue-50">
                  <Calendar size={32} className="text-blue-600 mx-auto mb-2" />
                  <p className="font-medium text-blue-800">
                    Select a room to start reservation.
                  </p>
                </div>
              ) : (
                <>
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mb-4">
                    <div className="text-sm font-medium text-blue-700">
                      Selected Room
                    </div>
                    <div className="text-xl font-bold text-blue-900 leading-tight">
                      {selectedRoom.name}
                    </div>
                    <div className="text-base text-gray-700 mt-1">
                      <span className="font-bold">
                        ₹ {parseFloat(selectedRoom.price).toLocaleString()}
                      </span>{' '}
                      / night
                    </div>
                  </div>

                  {/* Date Pickers */}
                  {/* Date Pickers */}
                  <div className="grid grid-cols-1 gap-4">
                    <label className="flex flex-col text-sm">
                      <span className="text-gray-700 font-medium mb-1 flex items-center">
                        <Calendar size={16} className="mr-1" /> Check-in Date
                      </span>
                      <DatePicker
                        selected={startDate}
                        onChange={date => {
                          setStartDate(date)
                          if (endDate && date >= endDate) setEndDate(null) // reset endDate if before startDate
                        }}
                        excludeDates={disabledDates} // booked dates blocked
                        minDate={new Date()}
                        dateFormat="yyyy-MM-dd"
                        className="border border-gray-400 rounded-lg px-4 py-2 text-black focus:ring-blue-500 focus:border-blue-500 outline-none w-full"
                      />
                    </label>

                    <label className="flex flex-col text-sm">
                      <span className="text-gray-700 font-medium mb-1 flex items-center">
                        <Calendar size={16} className="mr-1" /> Check-out Date
                      </span>
                      <DatePicker
                        selected={endDate}
                        onChange={date => setEndDate(date)}
                        excludeDates={disabledDates}
                        minDate={
                          startDate
                            ? new Date(startDate.getTime() + 86400000)
                            : new Date()
                        } // at least next day
                        dateFormat="yyyy-MM-dd"
                        className="border border-gray-400 rounded-lg px-4 py-2 text-black focus:ring-blue-500 focus:border-blue-500 outline-none w-full"
                      />
                    </label>
                  </div>

                  {/* Price summary, messages & Reserve button */}
                  {computedNights > 0 && (
                    <div className="mt-5 pt-4 border-t border-gray-200">
                      <div className="text-lg font-bold mb-2 text-gray-800">
                        Price Summary
                      </div>
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>
                          {computedNights} night(s) @ ₹
                          {pricePerNight.toLocaleString()}/night
                        </span>
                        <span className="font-medium">
                          ₹ {subtotal.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Tax ({Math.round(TAX_PERCENT * 100)}%)</span>
                        <span className="font-medium">
                          ₹{' '}
                          {tax.toLocaleString(undefined, {
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between text-xl font-extrabold text-blue-600 mt-3 border-t pt-3 border-blue-100">
                        <span>Total Payable</span>
                        <span>
                          ₹{' '}
                          {total.toLocaleString(undefined, {
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                    </div>
                  )}

                  {resError && (
                    <div className="mt-4 p-3 text-sm text-red-700 bg-red-100 border border-red-300 rounded-lg">
                      {resError}
                    </div>
                  )}
                  {resSuccess && (
                    <div className="mt-4 p-3 text-sm text-green-700 bg-green-100 border border-green-300 rounded-lg">
                      {resSuccess}
                    </div>
                  )}

                  <button
                    onClick={handleReserve}
                    disabled={
                      resLoading ||
                      computedNights <= 0 ||
                      !startDate ||
                      !endDate
                    }
                    className="mt-6 w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold text-lg shadow-lg hover:bg-blue-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {resLoading && (
                      <Loader2 size={20} className="animate-spin mr-2" />
                    )}
                    {resLoading
                      ? 'Processing...'
                      : `Reserve for ₹ ${total.toLocaleString(undefined, {
                          maximumFractionDigits: 0,
                        })}`}
                  </button>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default HotelDetail
