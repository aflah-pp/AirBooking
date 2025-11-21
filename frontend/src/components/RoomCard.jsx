import { Link } from 'react-router-dom'
import {
  Users,
  Maximize,
  IndianRupee,
  Info,
  Check,
  ArrowRight,
} from 'lucide-react'

function RoomCard({ room, onSelect, isSelected = false }) {
  // Added isSelected prop for clarity
  if (!room) return null

  const priceNumber = parseFloat(room.price ?? 0)

  // Use isSelected to highlight the card if it's the current selection (you'll need to pass this from HotelDetail)
  const cardClasses = `bg-white border p-5 rounded-xl flex flex-col sm:flex-row gap-5 items-start transition duration-300 hover:shadow-lg ${
    isSelected
      ? 'border-blue-600 ring-2 ring-blue-300 shadow-xl'
      : 'border-gray-200 shadow-md hover:border-blue-400'
  }`

  return (
    <div className={cardClasses}>
      {/* Image */}
      <div className="w-full sm:w-36 h-24 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
        <img
          src={room.img ?? '/assets/placeholder-room.jpg'}
          alt={room.name ?? 'Room'}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1">
        <h4 className="text-xl font-bold text-gray-900 flex items-center">
          {room.name}
          {isSelected && <Check size={20} className="ml-2 text-green-600" />}
        </h4>
        <div className="flex flex-wrap items-center text-sm text-gray-600 mt-2 gap-x-4 gap-y-1">
          <span className="flex items-center">
            <Users size={16} className="mr-2 text-blue-500" /> Max
            <b className="mr-1 ml-1"> {room.max_person ?? '—'} </b>
            guests
          </span>
          <span className="flex items-center">
            <Maximize size={16} className="mr-2 text-blue-500" />
            <b className="mr-1 ml-1">{room.size ?? '—'}</b> m²
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          : 'A comfortable room with standard amenities.'
        </p>
      </div>

      {/* Price & Actions */}
      <div className="sm:text-right flex flex-col justify-between items-start sm:items-end w-full sm:w-auto mt-4 sm:mt-0">
        <div>
          <div className="text-xl font-extrabold text-blue-600 flex items-center">
            <IndianRupee size={20} className="mr-1" />
            {priceNumber.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">per night</div>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <button
            onClick={() => onSelect(room)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-base font-semibold hover:bg-blue-700 transition shadow-md whitespace-nowrap flex items-center"
          >
            <Check size={18} className="mr-1" /> Select Room
          </button>

          <Link
            to={`/rooms/${room.id}`}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition whitespace-nowrap flex items-center"
          >
            Details <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default RoomCard
