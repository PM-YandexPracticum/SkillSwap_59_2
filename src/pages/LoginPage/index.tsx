import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/features/auth/ui/AuthLayout'
import { LoginForm } from '@/features/auth/ui/LoginForm'
import { login, selectAuthError, selectAuthIsLoading } from '@/features/auth/model/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { ROUTES } from '@/shared/lib/constants'
import type { LoginInput } from '@/shared/types'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as { from?: string } | null
  const from = state?.from ?? ROUTES.HOME
  const isLoading = useAppSelector(selectAuthIsLoading)
  const error = useAppSelector(selectAuthError)

  const handleClose = useCallback(() => {
    navigate(ROUTES.HOME)
  }, [navigate])

  const handleSubmit = useCallback(
    async (data: LoginInput) => {
      const result = await dispatch(login(data))
      if (login.fulfilled.match(result)) {
        navigate(from, { replace: true })
      }
    },
    [dispatch, navigate, from],
  )

  return (
    <AuthLayout step={0} onClose={handleClose}>
      <LoginForm onSubmit={handleSubmit} isLoading={isLoading} error={error} />
    </AuthLayout>
  )
}
