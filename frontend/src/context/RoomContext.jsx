import { createContext, useState, useCallback, useEffect } from 'react'
import api from '../services/axios'

export const RoomContext = createContext()

export const RoomProvider = ({ children }) => {
  const [hotels, setHotels] = useState([])
  const [roomsCache, setRoomsCache] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const safeRequest = async requestFn => {
    try {
      setLoading(true)
      setError(null)

      const res = await requestFn()
      return res?.data ?? null
    } catch (err) {
      const backend = err?.response?.data

      console.error('API Error:', backend ?? err.message)
      setError(backend ?? 'Something went wrong')
      return backend ?? { error: 'Something went wrong' }
    } finally {
      setLoading(false)
    }
  }

  // get hotels (cached)
  const getHotels = useCallback(async () => {
    if (hotels.length) return hotels
    const data = await safeRequest(() => api.get('/hotel/all/'))
    if (Array.isArray(data)) setHotels(data)
    return data
  }, [hotels])

  // get rooms for a hotel
  const getRooms = useCallback(
    async hotelId => {
      if (!hotelId) return null
      if (roomsCache[hotelId]) return roomsCache[hotelId]

      const data = await safeRequest(() => api.get(`hotel/rooms/${hotelId}/`))
      if (Array.isArray(data)) {
        setRoomsCache(prev => ({ ...prev, [hotelId]: data }))
      }
      return data
    },
    [roomsCache]
  )

  // get single room detail
  const getRoomDetail = useCallback(async roomId => {
    if (!roomId) return null
    const data = await safeRequest(() =>
      api.get(`hotel/rooms/${roomId}/details/`)
    )
    return data
  }, [])

  // reserve
  const reserveRoom = useCallback(
    async (roomId, start_date, end_date, hotelId) => {
      if (!roomId || !start_date || !end_date) {
        return { error: 'Missing required reservation fields' }
      }
      const payload = { room: roomId, start_date, end_date, hotel: hotelId }
      const data = await safeRequest(() => api.post('hotel/reserve/', payload))
      return data
    },
    []
  )
  const myReserves = async () => {
    return await api.get('hotel/my-reserve/')
  }

  const reservedDate = async selectedRoom => {
    return await api.get(`hotel/rooms/${selectedRoom}/booked-dates/`)
  }

  useEffect(() => {
    getHotels()
  }, [])

  return (
    <RoomContext.Provider
      value={{
        hotels,
        getHotels,
        getRooms,
        getRoomDetail,
        reserveRoom,
        loading,
        error,
        myReserves,
        reservedDate,
      }}
    >
      {children}
    </RoomContext.Provider>
  )
}
