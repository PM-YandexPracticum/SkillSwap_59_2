import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Button } from '@/shared/ui/Button'
import { EyeIcon } from '@/shared/ui/icons'
import { Input } from '@/shared/ui/Input'
import { isValidEmail, normalizeEmail } from '@/shared/lib/email'
import styles from './RegisterAccountForm.module.css'

type RegisterAccountFormProps = {
  email: string
  password: string
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onNext: () => void
  onLoginClick: () => void
  error?: string | null
}

const PASSWORD_MIN_LENGTH = 8

const getEmailError = (value: string) => {
  if (normalizeEmail(value) === '') return 'Введите email'
  if (!isValidEmail(value)) return 'Некорректный формат email'
  return null
}

const getPasswordError = (value: string) => {
  if (value === '') return 'Введите пароль'
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `Пароль должен содержать не менее ${PASSWORD_MIN_LENGTH} знаков`
  }
  return null
}

export const RegisterAccountForm = ({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onNext,
  onLoginClick,
  error,
}: RegisterAccountFormProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [isEmailChecked, setIsEmailChecked] = useState(false)
  const [isPasswordChecked, setIsPasswordChecked] = useState(false)

  const emailErrorText = emailError || error || undefined

  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target
    onEmailChange(value)
    if (isEmailChecked) setEmailError(getEmailError(value))
  }

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target
    onPasswordChange(value)
    if (isPasswordChecked) setPasswordError(getPasswordError(value))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextEmailError = getEmailError(email)
    const nextPasswordError = getPasswordError(password)

    setEmailError(nextEmailError)
    setPasswordError(nextPasswordError)
    if (nextEmailError) setIsEmailChecked(true)
    if (nextPasswordError) setIsPasswordChecked(true)

    if (!nextEmailError && !nextPasswordError) onNext()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.fields}>
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="Введите email"
          value={email}
          onChange={handleEmailChange}
          isError={Boolean(emailErrorText)}
          errorText={emailErrorText}
        />
        <Input
          label="Пароль"
          type={isPasswordVisible ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="Придумайте надёжный пароль"
          value={password}
          onChange={handlePasswordChange}
          iconRight={<EyeIcon />}
          onIconRightClick={() => setIsPasswordVisible((isVisible) => !isVisible)}
          isError={Boolean(passwordError)}
          errorText={passwordError ?? undefined}
        />
      </div>
      <div className={styles.actions}>
        <Button type="submit" isFullWidth>
          Далее
        </Button>
        <Button variant="text" className={styles.loginButton} onClick={onLoginClick}>
          Уже есть аккаунт? Войти
        </Button>
      </div>
    </form>
  )
}
