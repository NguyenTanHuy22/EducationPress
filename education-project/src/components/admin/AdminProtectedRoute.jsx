import { Navigate, Outlet, useLocation } from 'react-router'
import { useAdminAuth } from '../../context/AdminAuthContext.jsx'

export function AdminProtectedRoute() {
  const { isAuthenticated } = useAdminAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
