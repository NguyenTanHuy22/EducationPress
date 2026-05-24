import { Navigate, Outlet, useLocation } from 'react-router'
import { useClientAuth } from '../../context/ClientAuthContext.jsx'

export function ClientProtectedRoute() {
  const { isAuthenticated } = useClientAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
