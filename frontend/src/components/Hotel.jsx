import { Link } from 'react-router-dom'
import { MapPin, Phone, ArrowRight, Star } from 'lucide-react'
import placeholder from '../assets/placeholder-hotel.jpg'

function HotelCard({ hotel }) {
  if (!hotel || typeof hotel !== 'object') return null

  const rating = hotel.rating ?? (Math.random() * 1.5 + 3.5).toFixed(1)

  return (
    <div className="bg-white border border-gray-200 shadow-lg rounded-4xl overflow-hidden transform hover:scale-[1.02] hover:shadow-2xl transition duration-300 ease-in-out">
      {/* Image Section */}
      <Link to={`/hotels/${hotel.id}`}>
        <div className="w-full h-48 overflow-hidden bg-gray-300">
          <img
            src={hotel.image ?? placeholder}
            alt={hotel.name ?? 'Hotel'}
            loading="lazy"
            className="w-full h-full object-cover transition duration-300 hover:opacity-90"
          />
        </div>
      </Link>

      {/* Content Section */}
      <div className="p-5 flex flex-col">
        {/* Name and Rating */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-black leading-snug truncate">
            {hotel.name.toUpperCase()}
          </h3>
          <div className="flex items-center text-sm font-semibold text-yellow-600 bg-gray-200 px-2 py-1 rounded-full ml-3 flex-shrink-0">
            <Star
              size={14}
              className="mr-1 fill-yellow-500 stroke-yellow-500"
            />
            {rating}
          </div>
        </div>

        {/* Location and Contact */}
        <p className="text-sm text-black flex items-center mt-1">
          <MapPin size={16} className="mr-2 text-blue-800 flex-shrink-0" />
          <span className="truncate">
            {hotel.location ?? 'Location not available'}
          </span>
        </p>
        <p className="text-sm text-black flex items-center mt-1">
          <Phone size={16} className="mr-2 text-blue-800 flex-shrink-0" />
          <span className="truncate">{hotel.contact ?? '—'}</span>
        </p>

        {/* Separator and Action */}
        <hr className="my-4 border-gray-100" />

        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            Hotel ID:{' '}
            <span className="font-mono text-gray-500">
              {hotel.hotel_no ?? '—'}
            </span>
          </div>

          <Link
            to={`/hotels/${hotel.id}`}
            className="flex items-center text-blue-600 font-semibold text-sm hover:text-blue-800 transition"
          >
            View Rooms
            <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HotelCard
