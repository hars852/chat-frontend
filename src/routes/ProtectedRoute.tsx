import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { routes } from '../config/routes'
import { useAppSelector } from '../redux/hooks'
import { Loader } from '../components/common/Loader'

export function ProtectedRoute() {
  const { isAuthenticated, initialized } = useAppSelector((state) => state.auth)
  const location = useLocation()

  // Do not redirect while the refresh-token check is still running.
  if (!initialized) return <main className="route-loader"><Loader /></main>

  return isAuthenticated
    ? <Outlet />
    : <Navigate to={routes.login} replace state={{ from: location }} />
}
