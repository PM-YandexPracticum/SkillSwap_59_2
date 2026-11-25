import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RegisterAccountForm } from './RegisterAccountForm'

const renderForm = (email = '', password = '') => {
  const onNext = vi.fn()
  const onLoginClick = vi.fn()

  render(
    <RegisterAccountForm
      email={email}
      password={password}
      onEmailChange={vi.fn()}
      onPasswordChange={vi.fn()}
      onNext={onNext}
      onLoginClick={onLoginClick}
    />,
  )

  return { onNext, onLoginClick }
}

describe('RegisterAccountForm', () => {
  it('показывает ошибки пустых полей и не переходит дальше', async () => {
    const { onNext } = renderForm()

    await userEvent.click(screen.getByRole('button', { name: 'Далее' }))

    expect(screen.getByText('Введите email')).toBeInTheDocument()
    expect(screen.getByText('Введите пароль')).toBeInTheDocument()
    expect(onNext).not.toHaveBeenCalled()
  })

  it('переходит дальше при верных email и пароле', async () => {
    const { onNext } = renderForm('abc@mail.ru', '12345678')

    await userEvent.click(screen.getByRole('button', { name: 'Далее' }))

    expect(onNext).toHaveBeenCalledTimes(1)
  })

  it('«Войти» вызывает onLoginClick и не отправляет форму', async () => {
    const { onNext, onLoginClick } = renderForm()

    await userEvent.click(screen.getByRole('button', { name: 'Уже есть аккаунт? Войти' }))

    expect(onLoginClick).toHaveBeenCalledTimes(1)
    expect(onNext).not.toHaveBeenCalled()
    expect(screen.queryByText('Введите email')).not.toBeInTheDocument()
  })
})
