import { Route, Routes } from 'react-router-dom'
import { routes } from '../config/routes'
import { AuthLayout } from '../layouts/AuthLayout'
import { MainLayout } from '../layouts/MainLayout'
import { Login } from '../pages/auth/Login'
import { Register } from '../pages/auth/Register'
import { ForgotPassword } from '../pages/auth/ForgotPassword'
import { ResetPassword } from '../pages/auth/ResetPassword'
import { Home } from '../pages/dashboard/Home'
import { Chat } from '../pages/dashboard/Chat'
import { Profile } from '../pages/dashboard/Profile'
import { Settings } from '../pages/dashboard/Settings'
import { Notifications } from '../pages/dashboard/Notifications'
import { NotFound } from '../pages/NotFound'
import { ProtectedRoute } from './ProtectedRoute'
import { PublicRoute } from './PublicRoute'

export function AppRoutes() {
  return (
    <Routes>
      {/* Public-only authentication pages, including the signup page at /signup. */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={routes.login} element={<Login />} />
          <Route path={routes.signup} element={<Register />} />
          <Route path={routes.register} element={<Register />} />
          <Route path={routes.forgotPassword} element={<ForgotPassword />} />
          <Route path={routes.resetPassword} element={<ResetPassword />} />
        </Route>
      </Route>

      {/* Every application page is behind the authentication middleware. */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path={routes.home} element={<Home />} />
          <Route path={routes.chat} element={<Chat />} />
          <Route path={routes.profile} element={<Profile />} />
          <Route path={routes.settings} element={<Settings />} />
          <Route path={routes.notifications} element={<Notifications />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
