import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Hotel,
  MapPin,
  Calendar,
  Bed,
  Tag,
  ArrowLeft,
  Printer,
  AlertTriangle,
} from 'lucide-react'

function Row({ icon: Icon, label, value }) {
  return (
    <div className="flex justify-between items-center text-sm py-1">
      <div className="flex items-center text-gray-600">
        {Icon && <Icon size={14} className="mr-1 text-blue-500" />}
        <span className="uppercase tracking-wide text-[12px]">{label}</span>
      </div>

      <span className="font-semibold text-gray-900">{value}</span>
    </div>
  )
}

export default function ReserveTicket() {
  const { state } = useLocation()
  const navigate = useNavigate()

  if (!state || !state.reserve) {
    return (
      <div className="min-h-screen flex flex-col items-center  mt-20 justify-center bg-gray-900 p-6">
        <div className="bg-white p-10 rounded-xl shadow-lg border border-red-200 max-w-sm text-center">
          <AlertTriangle className="text-red-500 mb-4 mx-auto" size={48} />
          <p className="text-red-600 font-bold text-xl mb-3">
            No Reservation Found
          </p>
          <button
            onClick={() => navigate('/my-trips')}
            className="w-full flex items-center justify-center bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            <ArrowLeft size={20} className="mr-2" />
            Go to My Trips
          </button>
        </div>
      </div>
    )
  }

  const { reserve } = state
  const confirmationID = reserve.id.toString().padStart(6, '0')
  const nights =
    (new Date(reserve.end_date) - new Date(reserve.start_date)) /
    (1000 * 60 * 60 * 24)

  const qrCodeData = btoa(`CONFIRM-${confirmationID}-${reserve.start_date}`)

  return (
    <div className="py-12 px-4 min-h-screen mt-20 bg-gray-900 flex flex-col items-center print:bg-white">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl overflow-hidden border print:border print:rounded-none">
        {/* ===== TOP HEADER STRIP ===== */}
        <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide">
            RESERVATION TICKET
          </h1>
          <span className="font-mono text-lg">#{confirmationID}</span>
        </div>

        {/* ===== MAIN TICKET CONTENT ===== */}
        <div className="p-6 border-b border-dashed border-gray-300">
          <Row label="Hotel" value={reserve.hotel.name} icon={Hotel} />
          <Row label="Location" value={reserve.hotel.location} icon={MapPin} />
          <Row label="Room Type" value={reserve.room.name} icon={Bed} />
          <Row label="Amount" value={`₹ ${reserve.room.price}`} icon={Tag} />

          <div className="my-4 border-t border-dashed border-gray-300"></div>

          <Row label="Check-in" value={reserve.start_date} icon={Calendar} />
          <Row label="Check-out" value={reserve.end_date} icon={Calendar} />
          <Row label="Nights" value={`${nights}`} />
          <Row label="Booking ID" value={confirmationID} />
        </div>

        {/* ===== BOTTOM STUB WITH QR ===== */}
        <div className="flex items-center justify-between px-6 py-6 bg-gray-50">
          <div>
            <p className="text-gray-700 font-semibold mb-1">Scan to Verify</p>
            <p className="text-xs text-gray-500">Show this code at reception</p>
          </div>

          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${qrCodeData}`}
            alt="QR Code"
            className="w-28 h-28 bg-white p-2 rounded-lg border"
          />
        </div>
      </div>

      {/* PRINT BUTTON BELOW TICKET */}
      <div className="mt-6 print:hidden">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center px-6 py-2 text-sm font-semibold
               bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Printer size={18} className="mr-2" />
          Print Ticket
        </button>
      </div>

      {/* <div className="h-20 print:hidden"></div> */}
    </div>
  )
}
