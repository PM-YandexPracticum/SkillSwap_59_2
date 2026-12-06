import { Navigate, Outlet, useLocation } from 'react-router-dom'
import {
  selectAuthUser,
  selectIsAuthChecked,
  selectAuthCheckError,
} from '@/features/auth/model/authSlice'
import { useAppSelector } from '@/store/hooks'
import { ROUTES } from '@/shared/lib/constants'

export function ProtectedRoute() {
  const location = useLocation()
  const user = useAppSelector(selectAuthUser)
  const isAuthChecked = useAppSelector(selectIsAuthChecked)
  const authCheckError = useAppSelector(selectAuthCheckError)

  if (!isAuthChecked) {
    return <p>Загрузка...</p>
  }

  if (!user) {
    if (authCheckError) {
      return <p>Сервер временно недоступен. Попробуйте позже.</p>
    }

    const from = location.pathname + location.search + location.hash

    return <Navigate to={ROUTES.LOGIN} state={{ from }} replace />
  }

  return <Outlet />
}