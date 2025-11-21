import { AuthContext } from '../context/AuthContext'
import { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HiMenu, HiX } from 'react-icons/hi'
import { FaUserCircle, FaPlane } from 'react-icons/fa'

const Header = () => {
  const { user, logout } = useContext(AuthContext)
  const [header, setHeader] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setHeader(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Flights', path: '/flights' },
    { label: 'Hotel', path: '/hotels' },
    { label: 'My-Trips', path: '/my-trips' },
    { label: 'Contact', path: '/contact' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        header ? 'bg-white py-4 shadow-md' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto flex justify-between items-center px-4 lg:px-0">
        {/* Logo as Text + Icon */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <FaPlane
            className={`text-2xl transition-colors duration-300 ${
              header ? 'text-blue-700' : 'text-white'
            }`}
          />
          <span
            className={`transition-colors duration-300 ${
              header ? 'text-gray-800' : 'text-white'
            }`}
          >
            Air Booking
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-x-8 font-tertiary tracking-[2px] text-[14px] uppercase">
          {navLinks.map(({ label, path }) => (
            <Link
              to={path}
              key={label}
              className={`px-2 py-1 rounded-md transition-colors duration-200 ${
                header
                  ? 'text-gray-800 hover:text-blue-700'
                  : 'text-white hover:text-blue-300'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* User Section */}
        <div className="hidden lg:flex items-center gap-x-6">
          {!user ? (
            <div className="text-gray-700 font-semibold opacity-75">
              Not Logged In
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
              >
                <FaUserCircle
                  className={`text-3xl transition-colors duration-300 ${
                    header
                      ? 'text-gray-800 hover:text-blue-700'
                      : 'text-white hover:text-blue-300'
                  }`}
                />
                <span
                  className={`font-semibold transition-colors duration-300 ${
                    header
                      ? 'text-gray-800 hover:text-blue-700'
                      : 'text-white hover:text-blue-300'
                  }`}
                >
                  {user.username}
                </span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 bg-white w-48 rounded-xl shadow-lg p-3 border border-gray-200">
                  {localStorage.getItem('role') === 'ADMIN' && (
                    <a
                      href="/admin"
                      className="w-full block px-3 py-2 hover:bg-gray-100 rounded-lg text-blue-600 font-semibold"
                    >
                      Admin Panel
                    </a>
                  )}
                  <button
                    onClick={() => {
                      handleLogout()
                      setMenuOpen(false)
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-lg text-red-500 font-semibold"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          <button
            className={`text-2xl transition-colors duration-300 ${
              header ? 'text-gray-800' : 'text-white'
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-md w-full absolute top-full left-0 z-40">
          <nav className="flex flex-col gap-y-4 p-6 text-gray-800 uppercase">
            {navLinks.map(({ label, path }) => (
              <Link
                to={path}
                key={label}
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-700"
              >
                {label}
              </Link>
            ))}

            {!user ? (
              <div className="text-gray-700 font-semibold opacity-75">
                Not Logged In
              </div>
            ) : (
              <button
                onClick={() => {
                  logout()
                  setMenuOpen(false)
                }}
                className="text-red-500 font-semibold text-left"
              >
                Logout
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
