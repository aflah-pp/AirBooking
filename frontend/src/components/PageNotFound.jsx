import React from 'react'
import { FaExclamationTriangle } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-800 text-white px-4">
      {/* Icon */}
      <FaExclamationTriangle className="text-yellow-400 w-20 h-20 mb-6" />

      {/* Heading */}
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
        Oops! Page Not Fount 😅
      </h2>

      {/* Description */}
      <p className="text-center text-gray-300 mb-6">
        The page you are lokking for does not exist or has been moved. Dont
        worry, we gots you!
      </p>

      {/* Button */}
      <Link
        to="/"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition"
      >
        Go Back Home
      </Link>
    </div>
  )
}

export default PageNotFound
