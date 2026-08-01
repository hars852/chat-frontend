import { AppRoutes } from './routes/AppRoutes'
import { useEffect } from 'react'
import { useAppDispatch } from './redux/hooks'
import { restoreSession } from './redux/slices/authSlice'

export default function App() {
  const dispatch = useAppDispatch()
  useEffect(() => { void dispatch(restoreSession()) }, [dispatch])
  return <AppRoutes />
}
