import { Navigate, Outlet } from 'react-router-dom'
import { routes } from '../config/routes'
import { useAppSelector } from '../redux/hooks'

export function PublicRoute() {
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  return isAuthenticated ? <Navigate to={routes.home} replace /> : <Outlet />
}
