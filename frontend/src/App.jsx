import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Footer, Header, PageNotFound } from './components'
import PaymentInitiating from './pages/transaction/PaymentInitiating'
import PaymentStatus from './pages/transaction/PaymentStatus'
import ProtectedRoutes from './routes/ProtectedRoute'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import { AuthProvider } from './context/AuthContext'
import AdminDashboard from './pages/AdminDashboard'
import { FlightDetails } from './pages'
import MyTrips from './pages/Booked/MyTrips'
import BoardingPass from './components/BoardingPass'
import FlightHome from './pages/FlightHome'
import Contact from './pages/Contact.jsx'
import { RoomProvider } from './context/RoomContext'
import HotelDetail from './pages/HotelDetails'
import RoomDetail from './pages/RoomDetail'
import ReserveTicket from './components/ReserveTicket'
import HotelHome from './pages/HotelHome'
import Home from './pages/Home'
import FlightAdmin from './pages/admin/FlightAdmin.jsx'
import AdminRoute from './routes/AdminRoute.jsx'

const App = () => {
  return (
    <main className="">
      <AuthProvider>
        <RoomProvider>
          <BrowserRouter>
            <Header />

            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path={'/'} element={<Home />} />
              <Route element={<ProtectedRoutes />}>
                <Route element={<AdminRoute />}>
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/flight-admin" element={<FlightAdmin />} />
                </Route>

                <Route path={'/hotels'} element={<HotelHome />} />
                <Route path={'/hotels/:id'} element={<HotelDetail />} />
                <Route path={'/rooms/:id'} element={<RoomDetail />} />
                <Route path={'/my-trips'} element={<MyTrips />} />
                <Route path="/boarding-pass" element={<BoardingPass />} />
                <Route path="/reservation-ticket" element={<ReserveTicket />} />
                <Route path={'/payment'} element={<PaymentInitiating />} />
                <Route path={'/payment/status'} element={<PaymentStatus />} />
                <Route path={'/flights'} element={<FlightHome />} />
                <Route path={'/flights/:id'} element={<FlightDetails />} />
                <Route path={'/contact'} element={<Contact />} />
              </Route>
              <Route path={'*'} element={<PageNotFound />} />
            </Routes>

            <Footer />
          </BrowserRouter>
        </RoomProvider>
      </AuthProvider>
    </main>
  )
}

export default App
