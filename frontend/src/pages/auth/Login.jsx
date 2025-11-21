import { useState, useContext } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

const Login = () => {
  const { loginUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [message, setMessage] = useState(null)

  const handleLogin = async e => {
    e.preventDefault()
    try {
      const res = await loginUser(email, password)
      setMessage(res.message)

      if (res.access_token) {
        localStorage.setItem('access', res.access_token)
        localStorage.setItem('refresh', res.refresh_token)
        localStorage.setItem('username', res.username)
        localStorage.setItem('role', res.role)
        navigate('/')
      }
    } catch (err) {
      setMessage('Login failed. Check your credentials.')
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-950">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>

        {message && (
          <p className="text-center mb-4 text-indigo-400">{message}</p>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 bg-gray-800 rounded-lg focus:outline-none"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              placeholder="Password"
              className="w-full p-3 bg-gray-800 rounded-lg focus:outline-none"
              value={password}
              onChange={e => setPassword(e.target.value)}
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
            Sign In
          </button>

          <p className="text-center text-sm mt-4">
            Don’t have an account?{' '}
            <Link to="/register" className="text-indigo-400 hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
