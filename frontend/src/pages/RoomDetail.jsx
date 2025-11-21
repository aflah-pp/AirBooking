import { useEffect, useState, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { RoomContext } from '../context/RoomContext'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import {
  Loader2,
  ArrowLeft,
  Wifi,
  Utensils,
  Car,
  Dumbbell,
  Coffee,
  GlassWater,
  Bed,
  Maximize,
  Users,
  Tag,
  XCircle,
  MapPin,
  Info,
  CheckCircle,
} from 'lucide-react'

const amenityList = [
  { key: 'wifi', name: 'Wi-Fi', icon: Wifi },
  { key: 'food', name: 'Food', icon: Utensils },
  { key: 'parking_space', name: 'Parking', icon: Car },
  { key: 'gym', name: 'Gym', icon: Dumbbell },
  { key: 'coffee', name: 'Coffee', icon: Coffee },
  { key: 'drinks', name: 'Drinks', icon: GlassWater },
]

const AmenityItem = ({ amenityKey, room }) => {
  const amenity = amenityList.find(a => a.key === amenityKey)
  if (!amenity) return null

  const Icon = amenity.icon
  const isAvailable = room[amenityKey]

  return (
    <div
      className={`flex items-center p-3 rounded-lg transition ${
        isAvailable
          ? 'bg-green-50 text-green-700 border border-green-200'
          : 'bg-gray-100 text-gray-500'
      }`}
    >
      <Icon size={20} className="mr-3" />
      <span className="font-medium text-sm">{amenity.name}</span>

      <div
        className={`ml-auto px-2 py-0.5 text-xs font-bold rounded-full ${
          isAvailable ? 'bg-green-600 text-white' : 'bg-gray-400 text-white'
        }`}
      >
        {isAvailable ? 'Included' : 'Not Avail.'}
      </div>
    </div>
  )
}

const RoomDetail = () => {
  const { id } = useParams()
  const { getRoomDetail } = useContext(RoomContext)

  const [room, setRoom] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    setLoading(true)
    const data = await getRoomDetail(id)
    setRoom(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [id])

  if (loading)
    return (
      <div className="min-h-[80vh] grid place-items-center mt-20 bg-gray-50">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    )

  if (!room)
    return (
      <div className="min-h-[80vh] grid place-items-center mt-20 p-8 text-center bg-white">
        <XCircle className="text-red-500 mb-4" size={48} />
        <h2 className="text-2xl font-semibold text-gray-800">Room Not Found</h2>
        <p className="mt-2 text-gray-500">
          The room details could not be loaded.
        </p>
        <Link
          to="/hotels"
          className="mt-6 text-blue-600 hover:text-blue-800 flex items-center"
        >
          <ArrowLeft size={18} className="mr-1" /> Back to Hotels
        </Link>
      </div>
    )

  const images = [room.img, room.imgLg].filter(Boolean)

  return (
    <section className="py-12 bg-gray-900 min-h-screen mt-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Back nav */}
        <div className="flex justify-between items-center mb-6">
          <Link
            to={`/hotels/${room.hotel.id}`}
            className="flex items-center text-white hover:text-blue-800 font-medium transition"
          >
            <ArrowLeft size={20} className="mr-1 text-blue-600" />
            Back to {room.hotel.name} Rooms
          </Link>

          <div className="text-sm text-gray-600 bg-blue-100 px-3 py-1 rounded-full">
            Part of {room.hotel.name}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2">
            <div className="bg-gray-100 rounded-xl shadow-2xl overflow-hidden border border-gray-100">
              <div className="h-[450px] w-full bg-gray-200">
                <Swiper
                  modules={[Navigation, Pagination]}
                  navigation
                  pagination={{ clickable: true }}
                  className="h-full w-full rounded-xl"
                >
                  {images.map((src, i) => (
                    <SwiperSlide key={i}>
                      <img
                        src={src}
                        alt={`Room image ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              <div className="p-8">
                {/* Title */}
                <div className="flex justify-between items-start border-b pb-4 mb-4">
                  <h1 className="text-4xl font-extrabold text-gray-900">
                    {room.name}
                  </h1>
                  <div className="text-right ml-4">
                    <div className="text-3xl font-extrabold text-blue-600">
                      ₹ {parseFloat(room.price).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">Per Night</div>
                  </div>
                </div>

                {/* Specs */}
                <div className="flex flex-wrap gap-6 mb-8 text-gray-700">
                  <div className="flex items-center">
                    <Users size={20} className="mr-2 text-blue-500" />
                    <span className="font-semibold">
                      {room.max_person}
                    </span>{' '}
                    Guests Max
                  </div>

                  <div className="flex items-center">
                    <Maximize size={20} className="mr-2 text-blue-500" />
                    <span className="font-semibold">{room.size}</span> m²
                  </div>

                  <div className="flex items-center">
                    <Tag size={20} className="mr-2 text-blue-500" />
                    Room ID: <span className="font-mono ml-1">{room.id}</span>
                  </div>
                </div>

                {/* Description */}
                <h2 className="text-2xl font-bold text-gray-800 mb-3 border-b pb-2 flex items-center">
                  <Info size={24} className="mr-2 text-blue-600" /> Details
                </h2>

                <p className="text-gray-600 leading-relaxed mb-8">
                  {room.description}
                </p>

                {/* Amenities */}
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2 flex items-center">
                  <CheckCircle size={24} className="mr-2 text-blue-600" />
                  Amenities
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {amenityList.map(a => (
                    <AmenityItem key={a.key} amenityKey={a.key} room={room} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Reserve Panel */}
          <aside className="lg:col-span-1 sticky top-6 self-start">
            <div className="bg-white border rounded-xl p-6 shadow-xl border-t-4 border-blue-600">
              <h3 className="font-extrabold text-2xl text-gray-800 mb-4">
                Ready to Book?
              </h3>

              <div className="text-3xl font-extrabold text-blue-600 mb-4">
                ₹ {parseFloat(room.price).toLocaleString()}
                <span className="text-base font-normal text-gray-500">
                  / night
                </span>
              </div>

              <button
                onClick={() => alert(`Initiating reservation for ${room.name}`)}
                disabled={room.reserved}
                className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold text-lg shadow-lg hover:bg-blue-700 transition disabled:bg-gray-500 disabled:opacity-50"
              >
                {room.reserved ? 'Currently Reserved' : 'Check Availability'}
              </button>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <h4 className="font-bold text-gray-700 mb-2">Hotel Info</h4>
                <p className="text-sm text-gray-600">{room.hotel.name}</p>
                <p className="text-xs text-gray-500 flex items-center mt-1">
                  <MapPin size={14} className="mr-1" /> {room.hotel.location}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default RoomDetail
