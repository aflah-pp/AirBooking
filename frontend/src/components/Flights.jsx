import { SpinnerDotted } from 'spinners-react'
import FlightCard from './Flight'
import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { PlaneTakeoff, Loader2 } from 'lucide-react'
import { BsAirplane } from 'react-icons/bs'

const Flights = () => {
  const { flights, getFlights } = useContext(AuthContext)

  const [initialLoadComplete, setInitialLoadComplete] = useState(false)

  useEffect(() => {
    const loadFlights = async () => {
      await getFlights()
      setInitialLoadComplete(true)
    }

    loadFlights()
  }, [])

  const isLoading = !initialLoadComplete

  if (isLoading && flights.length === 0) {
    return (
      <div className="fixed inset-0 bg-gray-900/90 z-50 grid place-items-center">
        <Loader2 size={60} color="#fff" className="animate-spin" />
      </div>
    )
  }

  const noFlightsFound = flights && flights.length === 0

  if (noFlightsFound) {
    return (
      <section className="relative py-24 mt-30 min-h-[60vh] flex items-center justify-center bg-gray-950 overflow-hidden">
        {/* Big Airplane Icon in background for No Flights Found */}
        <BsAirplane className="absolute text-gray-800 text-[250px] sm:text-[350px] md:text-[500px] opacity-20 rotate-45 z-0" />
        <div className="relative flex flex-col items-center justify-center text-center p-10 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl max-w-lg mx-auto z-10">
          <PlaneTakeoff size={60} className="text-indigo-500 mb-4" />
          <h2 className="font-primary text-3xl font-bold text-white mb-2">
            No Flights Available
          </h2>
          <p className="text-gray-400 text-lg">
            We couldn't find any flights matching your criteria right now.
            Please try a different search or check back later.
          </p>
          <button
            onClick={() => getFlights()}
            className="mt-6 px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-500 transition shadow-lg"
          >
            Try Refreshing
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="relative py-24 min-h-screen md:mt-30 mt-0 bg-gray-900 overflow-hidden">
      {/* Big Airplane Icon in background for Flights List */}
      <BsAirplane className="absolute text-gray-800 text-[250px] sm:text-[350px] md:text-[500px] opacity-20 -rotate-12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0" />

      <div className="container mx-auto px-4 lg:px-0 pt-10 relative z-10">
        <div className="text-center mb-12">
          <p className="font-tertiary uppercase text-sm tracking-[6px] text-indigo-400">
            AirBooking
          </p>
          <h2 className="font-primary text-4xl font-extrabold text-white">
            Book Your Tickets
          </h2>
        </div>

        <div className="flex flex-col gap-6 max-w-5xl mx-auto">
          {flights.map(flight => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Flights
