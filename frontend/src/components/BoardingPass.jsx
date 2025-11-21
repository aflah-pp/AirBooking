import { useLocation, useNavigate } from 'react-router-dom'

// Reusable Info Component
function Info({ label, value, bold }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-wider text-gray-500">
        {label}
      </span>
      <span className={`text-gray-900 ${bold ? 'font-bold text-lg' : ''}`}>
        {value}
      </span>
    </div>
  )
}

function BoardingPass() {
  const { state } = useLocation()
  const navigate = useNavigate()

  if (!state || !state.trip) {
    return (
      <div className="p-10 text-center text-white">
        <p className="text-red-400 font-bold text-lg">No trip found.</p>
        <button
          onClick={() => navigate('/my-trips')}
          className="mt-4 bg-gray-900 text-white px-5 py-2 rounded-lg"
        >
          Go Back
        </button>
      </div>
    )
  }

  const { trip } = state

  // Airport Code Extraction
  const depCode =
    trip.flight.depart_city.match(/\((.*?)\)/)?.[1] || trip.flight.depart_city

  const arrCode =
    trip.flight.arrival_city.match(/\((.*?)\)/)?.[1] || trip.flight.arrival_city

  // Dummy QR code generator
  const qrValue = btoa(`TRIP-${trip.transaction.ref}-${Date.now()}`)

  return (
    <>
      <div className="py-10 px-4 mt-20 bg-gray-900  flex justify-center print:bg-white">
        {/* PRINT AREA ONLY */}
        <div
          id="print-section"
          className="w-full max-w-3xl bg-white shadow-2xl rounded-2xl overflow-hidden print:shadow-none print:border print:border-gray-300"
        >
          {/* MAIN TICKET */}
          <div className="flex flex-col lg:flex-row border border-gray-300 rounded-2xl">
            {/* LEFT SIDE */}
            <div className="flex-1 p-8 relative">
              {/* HEADER */}
              <div className="flex justify-between items-center border-b pb-4 mb-6">
                <h1 className="text-2xl text-black font-extrabold tracking-widest">
                  BOARDING PASS
                </h1>
                <span className="font-semibold text-blue-900 text-lg">
                  {trip.flight.airline}
                </span>
              </div>

              {/* ROUTE */}
              <div className="text-center mb-6">
                <div className="text-4xl font-extrabold text-black tracking-tight">
                  {depCode} — {arrCode}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {trip.flight.depart_city.split(' (')[0]} →{' '}
                  {trip.flight.arrival_city.split(' (')[0]}
                </div>
              </div>

              {/* FLIGHT INFO */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t pt-6">
                <Info label="Flight" value={trip.flight.flight_no} bold />
                <Info label="Departure" value={trip.flight.depart_time} />
                <Info label="Arrival" value={trip.flight.arrival_time} />
                <Info label="Date" value={trip.flight.depart_date} />
              </div>

              {/* PASSENGER */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-b py-6 mt-8">
                <div className="col-span-2">
                  <Info label="Passenger" value={trip.user.username} bold />
                </div>
                <Info label="Seat" value={trip.user.seat || 'M3'} bold />
                <Info label="Class" value={trip.user.class || 'ECO'} />
              </div>

              {/* TRANSACTION */}
              <div className="mt-6 text-xs text-gray-700 space-y-1">
                <p>
                  Ref:{' '}
                  <span className="font-mono font-semibold">
                    {trip.transaction.ref}
                  </span>
                </p>
                <p>
                  Status:{' '}
                  <span className="text-green-700 font-semibold">
                    {trip.transaction.status}
                  </span>{' '}
                  • Paid ₹{trip.transaction.amount.toLocaleString()}
                </p>
              </div>
            </div>

            {/* RIGHT STUB */}
            <div className="w-full lg:w-64 bg-gray-50 p-6 border-t lg:border-t-0 lg:border-l-2 border-gray-300 flex flex-col items-center">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                BOARDING STUB
              </h3>

              {/* QR */}
              <div className="p-2 border-4 border-gray-900 bg-white shadow-inner">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrValue}`}
                  alt="QR Code"
                  className="w-24 h-24"
                />
              </div>

              <div className="mt-6 space-y-4 text-center">
                <div>
                  <span className="text-[10px] text-gray-500 uppercase">
                    Gate
                  </span>
                  <p className="text-2xl font-extrabold text-blue-700">
                    {trip.flight.gate || 3}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] text-gray-500 uppercase">
                    Seat
                  </span>
                  <p className="text-2xl text-gray-700 font-extrabold">
                    {trip.user.seat || 'M3'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-8 print:hidden">
        <button
          onClick={() => window.print()}
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-xl shadow-lg"
        >
          Print / Save
        </button>
      </div>
    </>
  )
}

export default BoardingPass
