import { Navigate, Outlet } from 'react-router-dom'

const AdminRoute = () => {
  const role = localStorage.getItem('role')

  if (role === 'ADMIN') {
    return <Outlet />
  }

  return <Navigate to="/" replace />
}

export default AdminRoute
