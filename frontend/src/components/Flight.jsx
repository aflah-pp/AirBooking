import { Link } from 'react-router-dom'

function FlightCard({ flight }) {
  const getStatusBadge = status => {
    switch (status?.toLowerCase()) {
      case 'scheduled':
      case 'on-time':
        return {
          text: 'Scheduled',
          bg: 'bg-green-100',
          textClass: 'text-green-700',
        }
      case 'delayed':
        return {
          text: 'Delayed',
          bg: 'bg-orange-100',
          textClass: 'text-orange-700',
        }
      case 'canceled':
        return {
          text: 'Canceled',
          bg: 'bg-red-500',
          textClass: 'text-white',
        }
      case 'unknown':
      default:
        return {
          text: status || 'Unknown',
          bg: 'bg-gray-200',
          textClass: 'text-gray-600',
        }
    }
  }

  const statusInfo = getStatusBadge(flight.status)
  const numStops = parseInt(flight.stops, 10) || 0

  // Format price
  const formattedPrice = parseFloat(flight.price).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })

  const formatDate = dateString => {
    try {
      if (!dateString) return ''
      const [year, month, day] = dateString.split('-')
      const date = new Date(year, month - 1, day)
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })
    } catch (e) {
      return dateString
    }
  }

  const departDateDisplay = formatDate(flight.depart_date)
  const arrivalDateDisplay = formatDate(flight.arrive_date)

  return (
    <div
      className="
        bg-white border border-gray-200 shadow-xl rounded-4xl p-4 sm:p-6 relative
        flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4
        hover:shadow-2xl hover:border-indigo-300 transition-all duration-300
        min-w-full
      "
    >
      {/* Flight Status Label */}
      {flight.status && (
        <div
          className={`
          absolute top-0 right-0 transform translate-y-[-50%] translate-x-1
          px-3 py-1 text-[10px] font-bold rounded-full shadow-md
          ${statusInfo.bg} ${statusInfo.textClass} whitespace-nowrap z-10
        `}
        >
          {statusInfo.text.toUpperCase()}
        </div>
      )}

      {/* LEFT & CENTER SECTIONS (Route Details) */}
      <div className="flex flex-row flex-grow items-center justify-between sm:justify-start gap-4 sm:gap-6 md:gap-10 min-w-0">
        {/* Airline Info */}
        <div className="space-y-0.5 flex-shrink-0 min-w-[60px] sm:min-w-[80px]">
          <p className="font-semibold text-gray-900 text-base">
            {flight.airline}
          </p>
          <p className="text-xs text-gray-500">{flight.flight_no}</p>
        </div>

        {/* Route Details Container */}
        <div className="flex items-center gap-3 sm:gap-6">
          {/* Departure Time/Date */}
          <div className="text-center flex-shrink-0 min-w-[50px]">
            <p className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight">
              {flight.depart_time.substring(0, 5)}
            </p>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              {flight.depart_city}
            </p>
            {/* NEW: Depart Date */}
            <p className="text-[10px] font-semibold text-gray-500 mt-1">
              {departDateDisplay}
            </p>
          </div>

          {/* Timeline */}
          <div className="flex flex-col items-center flex-shrink-0 min-w-[60px]">
            <div className="flex items-center w-full">
              <div className="w-2 h-2 rounded-full bg-indigo-600 flex-shrink-0"></div>

              <div className="flex-grow h-[2px] bg-gray-300 relative">
                <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-indigo-600 text-base">
                  ✈
                </span>
              </div>

              <div className="w-2 h-2 rounded-full bg-indigo-600 flex-shrink-0"></div>
            </div>

            {/* Duration & Stops */}
            <div className="flex flex-col items-center mt-1">
              <div className="flex items-center gap-1 text-xs text-gray-600">
                <span className="text-sm">⏱</span>
                <span className="font-medium">
                  {flight.duration.substring(0, 5)}
                </span>
              </div>
              <p
                className={`text-[10px] font-semibold mt-0.5 ${
                  numStops === 0 ? 'text-green-600' : 'text-indigo-600'
                }`}
              >
                {numStops === 0 ? 'Non-Stop' : `${numStops} Stop(s)`}
              </p>
            </div>
          </div>

          {/* Arrival Time/Date */}
          <div className="text-center flex-shrink-0 min-w-[50px]">
            <p className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight">
              {flight.arrival_time.substring(0, 5)}
            </p>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              {flight.arrival_city}
            </p>
            {/* NEW: Arrival Date & Next Day Indicator */}
            <p className="text-[10px] font-semibold text-gray-500 mt-1">
              {arrivalDateDisplay}
            </p>
            {flight.arrive_next_day === true && (
              <p className="text-xs text-orange-600 font-semibold mt-1">
                +1 day
              </p>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT SECTION (Price & CTA) - Added sm:border-l for visual separation on desktop */}
      <div className="w-full sm:w-auto text-left sm:text-right flex items-center justify-between sm:block pt-3 sm:pt-0 border-t sm:border-t-0 sm:border-l border-gray-100 sm:pl-6 md:pl-8">
        <div className="sm:pr-4">
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
            ₹ {formattedPrice}
          </p>
          <p className="text-xs text-gray-500 mb-2">per person</p>
        </div>

        <Link
          to={`/flights/${flight.id}`}
          className="inline-block px-4 py-2 text-sm font-semibold rounded-lg
                     bg-indigo-600 text-white shadow-lg
                     hover:bg-indigo-700 transition-all duration-200 flex-shrink-0"
        >
          View Deal
        </Link>
      </div>
    </div>
  )
}

export default FlightCard
