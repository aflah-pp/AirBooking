import {
  FaPlane,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {
  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Flights', path: '/flights' },
    { label: 'Hotels', path: '/hotels' },
    { label: 'My Trips', path: '/my-trips' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4 sm:px-0 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Logo & Brand */}
        <div className="flex flex-col items-center sm:items-start gap-2">
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold hover:text-blue-400 transition-colors duration-300"
          >
            <FaPlane />
            <span>Air Booking</span>
          </Link>
          <p className="text-sm opacity-75 mt-2">
            Your trusted partner for flights and hotels worldwide.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center sm:items-start">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-sm">
            {navLinks.map(({ label, path }) => (
              <li key={label}>
                <Link
                  to={path}
                  className="hover:text-blue-400 transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social & Contact */}
        <div className="flex flex-col items-center sm:items-start">
          <h3 className="text-lg font-semibold mb-3">Connect With Us</h3>
          <div className="flex gap-4 mb-3">
            <a
              href="#"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <FaLinkedinIn />
            </a>
          </div>
          <p className="text-sm opacity-75">
            Email: support@airbooking.com <br />
            Phone: +1 234 567 890
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white border-opacity-25 mt-8 pt-6 text-center text-sm opacity-75">
        © {new Date().getFullYear()} Air Booking. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer
