import { LoginInput } from '@/api'
import { isValidEmail, normalizeEmail } from '@/shared/lib/email'
import { WRONG_CREDENTIALS_MESSAGE } from '@/features/auth/model/loginErrors'
import { Button } from '@/shared/ui/Button'
import { EyeIcon } from '@/shared/ui/icons'
import { Input } from '@/shared/ui/Input'
import { SyntheticEvent, useState } from 'react'
import styles from './LoginForm.module.css'

type LoginFormProps = {
  onSubmit: (data: LoginInput) => void
  onInputChange?: () => void
  isLoading?: boolean
  error?: string | null
}

export const LoginForm = ({
  onSubmit,
  onInputChange,
  isLoading: externalLoading,
  error: externalError,
}: LoginFormProps) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [internalLoading, setInternalLoading] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault()
    setPasswordError(null)
    setEmailError(null)

    if (password.length < 8) {
      setPasswordError(WRONG_CREDENTIALS_MESSAGE)
      setInternalLoading(false)
      return
    }

    if (!isValidEmail(email)) {
      setEmailError('Некорректный формат email')
      setInternalLoading(false)
      return
    }

    setInternalLoading(true)
    onSubmit({ email: normalizeEmail(email), password })
    setInternalLoading(false)
  }

  const loading = externalLoading || internalLoading
  const displayError = externalError || emailError || passwordError

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <Input
        type="email"
        label="Email"
        placeholder="Введите email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value)
          setEmailError(null)
          onInputChange?.()
        }}
        isError={Boolean(displayError)}
      />

      <Input
        label="Пароль"
        type={showPassword ? 'text' : 'password'}
        placeholder="Введите ваш пароль"
        value={password}
        onChange={(event) => {
          setPassword(event.target.value)
          setPasswordError(null)
          onInputChange?.()
        }}
        iconRight={<EyeIcon />}
        onIconRightClick={() => setShowPassword((prev) => !prev)}
        isError={Boolean(displayError)}
        errorText={displayError ?? undefined}
      />

      <Button
        type="submit"
        variant="primary"
        className={styles.submitButton}
        disabled={loading || email.length == 0 || password.length == 0}
      >
        Войти
      </Button>
    </form>
  )
}

export default LoginForm
