import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext'
import StatusMessage from './StatusMessage'

/** Layout route: renders child routes only for logged-in users. */
export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <StatusMessage type="loading" text="Checking your session…" />
  // remember where the user wanted to go -> LoginPage sends them back after login
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />

  return <Outlet />
}
