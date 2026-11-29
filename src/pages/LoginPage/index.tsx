import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/features/auth/ui/AuthLayout'
import { LoginForm } from '@/features/auth/ui/LoginForm'
import { login } from '@/features/auth/model/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { ROUTES } from '@/shared/lib/constants'
import type { LoginInput } from '@/shared/types'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { isLoading, error } = useAppSelector((state) => state.auth)

  const handleClose = useCallback(() => {
    navigate(ROUTES.HOME)
  }, [navigate])

  const handleSubmit = useCallback(
    async (data: LoginInput) => {
      const result = await dispatch(login(data))
      if (login.fulfilled.match(result)) {
        navigate(ROUTES.HOME)
      }
    },
    [dispatch, navigate],
  )

  return (
    <AuthLayout step={0} onClose={handleClose}>
      <LoginForm onSubmit={handleSubmit} isLoading={isLoading} error={error} />
    </AuthLayout>
  )
}