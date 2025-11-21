import { useState, useContext } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

const Register = () => {
  const { registerUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const [show, setShow] = useState(false)
  const [message, setMessage] = useState(null)

  const [formData, setFormData] = useState({
    email: '',
    username: '',
    phone_number: '',
    password: '',
  })

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRegister = async e => {
    e.preventDefault()
    try {
      const res = await registerUser(formData)
      setMessage(res.message)

      if (res.message.includes('User registered successfully')) {
        setTimeout(() => navigate('/login'), 2000)
      }
    } catch (err) {
      setMessage('Registration failed. Try again.')
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-950">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Register</h2>

        {message && (
          <p className="text-center mb-4 text-indigo-400">{message}</p>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 rounded-lg focus:outline-none"
            required
          />

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 rounded-lg focus:outline-none"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 rounded-lg focus:outline-none"
            required
          />

          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 bg-gray-800 rounded-lg focus:outline-none"
              required
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-3 text-gray-400"
            >
              {show ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold"
          >
            Create Account
          </button>

          <p className="text-center text-sm mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-400 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Register
