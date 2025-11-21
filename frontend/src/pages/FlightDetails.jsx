import { ScrollToTop } from '../components'
import { useParams, useNavigate } from 'react-router-dom'
import { BsAirplane, BsClock } from 'react-icons/bs'
import { FaCheck } from 'react-icons/fa'
import { X, Check, DollarSign } from 'lucide-react'
import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import api from '../services/axios'

const FlightDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { flightDetail, predictPrice } = useContext(AuthContext)
  const [modalOpen, setModalOpen] = useState(false)
  const [prediction, setPrediction] = useState(null)
  const [data, setData] = useState(null)

  const flight = data?.flight || {}
  const extraInfo = data || {}

  const detail = async () => {
    try {
      const res = await flightDetail(id)
      setData(res.data)
    } catch (error) {
      console.error('Error fetching flight details:', error)
      setData(null)
    }
  }

  const fetchPrediction = async () => {
    try {
      const res = await predictPrice(id)

      setPrediction(res.data)
      setModalOpen(true)
    } catch (err) {
      console.error('Prediction failed:', err)
      alert('Failed to get prediction.')
    }
  }

  useEffect(() => {
    detail()
  }, [id])

  const renderFeature = (value, label) => {
    const IconComponent = value ? Check : X
    const iconColor = value ? 'text-green-500' : 'text-red-500'

    return (
      <li className="flex items-center gap-x-3 text-gray-900">
        <IconComponent className={`w-4 h-4 ${iconColor} flex-shrink-0`} />
        <span
          className={`text-sm ${
            !value ? 'line-through text-gray-500' : 'text-gray-700'
          }`}
        >
          {label}
        </span>
      </li>
    )
  }

  const calculateTotal = priceString => {
    const basePrice = parseFloat(priceString) || 0
    const taxes = 540
    return (basePrice + taxes).toFixed(0)
  }

  const totalDue = calculateTotal(flight.price)
  const formattedPrice = parseFloat(flight.price || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })

  // ==========================================
  // 🔥 HANDLE BUY NOW → PAYMENT INITIATION
  // ==========================================

  const handleBuyNow = async () => {
    try {
      const basePrice = parseFloat(flight.price)
      const taxes = 540
      const finalAmount = basePrice + taxes

      const response = await api.post('transaction/payment-initiate/', {
        flight_id: id,
        amount: finalAmount,
      })

      if (response.data?.order_id) {
        navigate(
          `/payment?order_id=${response.data.order_id}&amount=${finalAmount}`
        )
      } else {
        alert('Error initiating payment: Missing order_id')
      }
    } catch (error) {
      console.error('Payment initiation failed:', error)
      alert('Failed to start payment. Please try again.')
    }
  }

  if (!data) {
    if (data === null) {
      return (
        <p className="text-center mt-20 text-gray-500 font-semibold">
          Loading flight details...
        </p>
      )
    }
    return (
      <p className="text-center mt-20 text-red-500 font-semibold">
        Flight not found or an error occurred.
      </p>
    )
  }

  return (
    <section className="pb-24 pt-0 bg-gray-900 mt-10 min-h-screen">
      <ScrollToTop />

      <div className="relative h-[200px] sm:h-[250px] bg-gray-900 flex items-center justify-center shadow-2xl">
        <BsAirplane className="absolute text-gray-700 text-[200px] sm:text-[300px] md:text-[400px] opacity-20 -rotate-12" />
        <div className="relative z-10 p-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white text-center">
            {flight.airline}
          </h1>
          <p className="text-center text-gray-300 text-xl font-medium mt-1">
            {flight.depart_city} to {flight.arrival_city} – Flight{' '}
            {flight.flight_no}
          </p>
        </div>
      </div>

      <div
        className={`py-2 text-center font-bold text-white shadow-md
           ${
             flight.status === 'scheduled' || flight.status === 'on-time'
               ? 'bg-green-800'
               : flight.status === 'delayed'
               ? 'bg-orange-600'
               : 'bg-red-600'
           }`}
      >
        FLIGHT STATUS: {flight.status?.toUpperCase() || 'UNKNOWN'}
      </div>

      <div className="max-w-6xl mx-auto px-4  lg:px-6">
        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          {/* LEFT SIDE */}
          <div className="w-full lg:w-[65%] space-y-10">
            {/* DESCRIPTION */}
            <div className="bg-white shadow-xl rounded-xl p-6 sm:p-8 border border-gray-100">
              <h3 className="text-2xl font-bold mb-4 text-indigo-700 border-b pb-2">
                Flight Description
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm">
                {extraInfo.description ||
                  'No official description provided for this flight path.'}
              </p>
            </div>

            {/* ROUTE */}
            <div className="bg-white shadow-xl rounded-xl p-6 sm:p-8 border border-gray-100">
              <h2 className="flex items-center gap-2 text-2xl font-bold mb-6 text-indigo-700 border-b pb-2">
                <BsAirplane className="text-3xl" /> Route & Schedule
              </h2>

              <div className="flex items-start justify-between">
                <div className="text-center flex-shrink-0">
                  <p className="text-4xl font-extrabold text-gray-900">
                    {flight.depart_time?.substring(0, 5)}
                  </p>
                  <p className="text-gray-700 text-lg font-bold mt-1">
                    {flight.depart_city}
                  </p>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {flight.depart_date}
                  </p>
                </div>

                <div className="flex flex-col items-center text-gray-700 mx-4">
                  <div className="w-32 h-[2px] bg-gray-300"></div>
                  <BsAirplane className="rotate-90 text-2xl my-1 text-indigo-600" />
                  <div className="w-32 h-[2px] bg-gray-300"></div>

                  <div className="flex items-center gap-1 mt-3 text-sm font-bold text-gray-800">
                    <BsClock className="text-indigo-600" />{' '}
                    {flight.duration?.substring(0, 5)}
                  </div>

                  <p
                    className={`text-xs font-semibold mt-1 ${
                      flight.stops === 0 ? 'text-green-700' : 'text-orange-700'
                    }`}
                  >
                    {flight.stops === 0
                      ? 'Non-Stop'
                      : `${flight.stops} Stop(s)`}
                  </p>
                </div>

                <div className="text-center flex-shrink-0">
                  <p className="text-4xl font-extrabold text-gray-900">
                    {flight.arrival_time?.substring(0, 5)}
                  </p>
                  <p className="text-gray-700 text-lg font-bold mt-1">
                    {flight.arrival_city}
                  </p>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {flight.arrive_date}
                  </p>

                  {flight.arrive_next_day === true && (
                    <p className="text-xs text-orange-600 font-bold mt-1">
                      +1 day
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* FEATURES */}
            <div className="bg-white shadow-xl rounded-xl p-6 sm:p-8 border border-gray-100">
              <h3 className="text-2xl font-bold mb-6 text-indigo-700 border-b pb-2">
                Included Features & Policy
              </h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                {renderFeature(
                  extraInfo.free_carry_on_bags,
                  'Free Carry-On Bag'
                )}
                {renderFeature(
                  extraInfo.on_time_ranking,
                  'Good On-Time Ranking'
                )}
                {renderFeature(extraInfo.meal, 'In-Flight Meal')}
                {renderFeature(extraInfo.boarding_pass, 'Mobile Boarding Pass')}

                {renderFeature(true, 'ID verification required')}
              </ul>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-[35%] space-y-12">
            <div className="bg-white shadow-2xl rounded-xl p-6 sm:p-8 border border-indigo-200  lg:top-8 z-10">
              <h3 className="flex items-center gap-2 text-2xl font-bold mb-4 text-indigo-700 border-b pb-2">
                <DollarSign className="w-6 h-6" /> Fare Summary
              </h3>

              <div className="flex justify-between text-lg text-gray-800 py-1">
                <span>Base Price</span>
                <span className="font-semibold">₹ {formattedPrice}</span>
              </div>

              <div className="flex justify-between text-gray-600 text-sm py-1 border-b border-dashed pb-3 mb-2">
                <span>Taxes & Fees</span>
                <span>₹ 540</span>
              </div>

              <div className="flex justify-between pt-2 text-2xl font-extrabold text-gray-900">
                <span>Total Due</span>
                <span>₹ {totalDue}</span>
              </div>

              {/* 🔥 BUY NOW BUTTON */}
              <button
                onClick={handleBuyNow}
                className="w-full mt-6 py-4 rounded-xl bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition shadow-lg transform hover:scale-[1.01] duration-200"
              >
                Book Now – ₹ {totalDue}
              </button>
              <button
                onClick={fetchPrediction}
                className="w-full mt-6 py-4 rounded-xl bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition shadow-lg transform hover:scale-[1.01] duration-200"
              >
                Predict Price For Future
              </button>
            </div>
            <div className="bg-white shadow-xl rounded-xl p-6 sm:p-8 border border-gray-100">
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                General Rules
              </h3>

              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <FaCheck className="text-green-700 flex-shrink-0 mt-0.5" /> ID
                  verification required at check-in.
                </li>
                <li className="flex gap-3">
                  <FaCheck className="text-green-700 flex-shrink-0 mt-0.5" />{' '}
                  Check-in closes 45 minutes before departure.
                </li>
                <li className="flex gap-3">
                  <FaCheck className="text-green-700 flex-shrink-0 mt-0.5" />{' '}
                  Baggage drop closes 60 minutes prior.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {modalOpen && prediction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Title */}
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Flight Price Prediction
            </h2>

            {/* Prediction Details */}
            <div className="space-y-2 text-gray-800">
              <p>
                <span className="font-semibold">Flight ID:</span>{' '}
                {prediction.flight_id}
              </p>
              <p>
                <span className="font-semibold">Current Price:</span> ₹{' '}
                {prediction.current_price}
              </p>
              <p>
                <span className="font-semibold">Predicted Price:</span> ₹{' '}
                {prediction.predicted_price}
              </p>
              <p className="font-semibold">
                Suggestion:{' '}
                <span className="text-green-600">{prediction.suggestion}</span>
              </p>

              {/* ⚠ Warning / Caution Note */}
              <p className="mt-4 text-sm text-yellow-700 font-medium bg-yellow-100 p-2 rounded">
                ⚠ Note: This prediction is based on our historical data and
                trends. Prices may change and are{' '}
                <strong>not guaranteed</strong>. Enjoy your journey responsibly
                and don’t let predictions ruin your plans!
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setModalOpen(false)}
              className="mt-4 w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default FlightDetails
