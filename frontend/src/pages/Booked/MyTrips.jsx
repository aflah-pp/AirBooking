import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { RoomContext } from '../../context/RoomContext'
import { useNavigate } from 'react-router-dom'

// ---------------- ICON WRAPPER ----------------
const IconWrapper = ({ children, className = '' }) => (
  <div className={`p-2 rounded-xl bg-gray-100 shadow-sm ${className}`}>
    {children}
  </div>
)

// ---------------- ICONS ----------------
const CheckCircle = () => (
  <IconWrapper>
    <svg
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-green-600"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  </IconWrapper>
)

const Clock = () => (
  <IconWrapper>
    <svg
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-yellow-600"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  </IconWrapper>
)

const XCircle = () => (
  <IconWrapper>
    <svg
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-red-600"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  </IconWrapper>
)

const Plane = () => (
  <IconWrapper>
    <svg
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-blue-600"
    >
      <path d="M17.8 19.2 20 21l2-2" />
      <path d="M9 17l3-3 3 3" />
      <path d="M17.5 12.5 22 17l-1-1-3-3-4-4L6 4l-1 1-3 3 4 4 4 4 3 3 1-1Z" />
    </svg>
  </IconWrapper>
)

const BedIcon = () => (
  <IconWrapper>
    <svg
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-purple-600"
    >
      <path d="M3 7v10" />
      <path d="M21 7v10" />
      <path d="M3 10h18" />
      <path d="M7 7h3a4 4 0 0 1 4 4v3H3v-3a4 4 0 0 1 4-4Z" />
    </svg>
  </IconWrapper>
)

// ---------------- STATUS CHIP ----------------
const StatusChip = ({ status }) => {
  const s = status.toLowerCase()
  let Icon, color, text

  if (s === 'completed') {
    Icon = CheckCircle
    color = 'bg-green-100 text-green-700 border border-green-300'
    text = 'Completed'
  } else if (s === 'pending') {
    Icon = Clock
    color = 'bg-yellow-100 text-yellow-700 border border-yellow-300'
    text = 'Processing'
  } else {
    Icon = XCircle
    color = 'bg-red-100 text-red-700 border border-red-300'
    text = 'Failed'
  }

  return (
    <div
      className={`px-3 py-1 text-xs font-medium rounded-full flex items-center gap-2 ${color}`}
    >
      <Icon /> {text}
    </div>
  )
}

// ---------------- EMPTY COMPONENTS ----------------
const NoTrips = () => (
  <div className="text-center py-10 text-gray-400 text-lg">
    ✈️ No flights booked yet.
  </div>
)

const NoReservations = () => (
  <div className="text-center py-10 text-gray-400 text-lg">
    🛏️ No room reservations yet.
  </div>
)

// ---------------- MAIN COMPONENT ----------------
function MyTrips() {
  const { myTrips } = useContext(AuthContext)
  const { myReserves } = useContext(RoomContext)
  const navigate = useNavigate()

  const [trips, setTrips] = useState([])
  const [reservations, setReservations] = useState([])
  const [activeTab, setActiveTab] = useState('ALL')
  const [isLoading, setIsLoading] = useState(true)

  const tabs = [
    { label: 'All Trips', value: 'ALL' },
    { label: 'Completed', value: 'completed' },
    { label: 'Processing', value: 'pending' },
    { label: 'Failed', value: 'failed' },
    { label: 'Reserved', value: 'reserved' },
  ]

  const loadData = async () => {
    try {
      const t = await myTrips()
      const r = await myReserves()

      setTrips(Array.isArray(t.data) ? t.data : [])
      setReservations(Array.isArray(r.data) ? r.data : [])
    } catch (err) {
      console.log('Error loading data:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  // ---------------- FILTER LOGIC ----------------
  const filteredTrips =
    activeTab === 'reserved'
      ? reservations
      : trips.filter(t =>
          activeTab === 'ALL'
            ? true
            : t.transaction.status.toLowerCase() === activeTab
        )

  return (
    <div className="min-h-screen bg-gray-900 px-4 mt-20 sm:px-10 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-10 text-white text-center tracking-wide">
          My Trips & Stays
        </h1>

        {/* ---------------- TABS ---------------- */}
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {tabs.map(t => (
            <button
              key={t.value}
              onClick={() => setActiveTab(t.value)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-md
                ${
                  activeTab === t.value
                    ? 'bg-blue-600 text-white scale-105'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ---------------- LOADING ---------------- */}
        {isLoading && (
          <div className="text-center p-10 text-gray-400">Loading...</div>
        )}

        {/* ---------------- EMPTY STATES ---------------- */}
        {!isLoading && filteredTrips.length === 0 && (
          <>{activeTab === 'reserved' ? <NoReservations /> : <NoTrips />}</>
        )}

        {/* ---------------- OUTPUT LIST ---------------- */}
        <div className="space-y-6">
          {/* -------- FLIGHTS -------- */}
          {activeTab !== 'reserved' &&
            filteredTrips.map(trip => (
              <div
                key={trip.id}
                className="bg-white p-6 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-gray-200"
              >
                <div className="flex items-start gap-4">
                  <Plane />
                  <div>
                    <p className="text-lg font-bold text-black">
                      {trip.flight.airline}
                    </p>
                    <p className="text-gray-700 text-sm">
                      {trip.flight.depart_city} → {trip.flight.arrival_city}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Date: {trip.flight.depart_date}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 items-start md:items-end">
                  <StatusChip status={trip.transaction.status} />

                  {trip.transaction.status === 'completed' && (
                    <button
                      onClick={() =>
                        navigate('/boarding-pass', { state: { trip } })
                      }
                      className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 shadow-md"
                    >
                      View Boarding Pass
                    </button>
                  )}
                </div>
              </div>
            ))}

          {/* -------- RESERVATIONS -------- */}
          {activeTab === 'reserved' &&
            reservations.map(res => (
              <div
                key={res.id}
                className="bg-white p-6 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-gray-200"
              >
                <div className="flex items-start gap-4">
                  <BedIcon />
                  <div>
                    <p className="text-lg font-bold text-black">
                      {res.hotel.name}
                    </p>
                    <p className="text-gray-700 text-sm">
                      {res.hotel.location}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Room: {res.room.name} • ₹{res.room.price}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {res.start_date} → {res.end_date}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() =>
                    navigate('/reservation-ticket', { state: { reserve: res } })
                  }
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 shadow-md"
                >
                  View Reservation Ticket
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default MyTrips
