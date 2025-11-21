import { createContext, useState, useEffect } from 'react'
import api from '../services/axios'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [flights, setFlights] = useState([])

  const loginUser = async (email, password) => {
    try {
      const res = await api.post('auth/login/', { email, password })
      localStorage.setItem('access', res.data.access)
      localStorage.setItem('refresh', res.data.refresh)
      setUser(res.data.username)
      return res.data
    } catch (err) {
      console.error('Login failed:', err?.response?.data?.detail || err.message)
      throw err
    }
  }

  const registerUser = async formData => {
    try {
      const res = await api.post('auth/register/', formData)
      return res.data
    } catch (err) {
      console.error(
        'Registration failed:',
        err?.response?.data?.detail || err.message
      )
      throw err
    }
  }

  const logout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    localStorage.removeItem('username')
    localStorage.removeItem('role')
    setUser(null)
  }

  const fetchPendingUsers = async () => {
    return await api.get('auth/users/pending/')
  }
  const allUsers = async () => {
    return await api.get('auth/users/all/')
  }

  const approveUserRequest = async id => {
    return await api.post(`auth/users/approve/${id}/`)
  }

  const rejectUserRequest = async id => {
    return await api.post(`auth/users/reject/${id}/`)
  }

  const getFlights = async () => {
    const res = await api.get('flights/all/')
    setFlights(res.data)
    return res
  }

  const filterFlights = async (depart_city, arrival_city, date) => {
    const res = await api.get('flights/filter/', {
      params: {
        depart_city: depart_city || '',
        arrival_city: arrival_city || '',
        date: date || '',
      },
    })

    setFlights(res.data)
    return res
  }

  const flightDetail = async id => {
    return await api.get(`flights/detail/${id}/`)
  }

  const myTrips = async () => {
    return await api.get('transaction/my-trips/')
  }

  const predictPrice = async id => {
    return await api.get(`flights/${id}/predict_price/`)
  }

  useEffect(() => {
    const token = localStorage.getItem('access')
    const username = localStorage.getItem('username')
    if (token) {
      setUser({ username })
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        loginUser,
        registerUser,
        logout,
        fetchPendingUsers,
        approveUserRequest,
        rejectUserRequest,
        allUsers,
        flights,
        getFlights,
        filterFlights,
        flightDetail,
        myTrips,
        predictPrice,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
