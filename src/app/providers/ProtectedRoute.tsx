import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAppSelector } from '@/store/hooks'
import { ROUTES } from '@/shared/lib/constants'

export function ProtectedRoute() {
  const location = useLocation()
  const { user, isAuthChecked } = useAppSelector((state) => state.auth)

  if (!isAuthChecked) {
    return <p>Загрузка...</p>
  }

  if (!user) {
    const from = location.pathname + location.search + location.hash

    return <Navigate to={ROUTES.LOGIN} state={{ from }} replace />
  }

  return <Outlet />
}
