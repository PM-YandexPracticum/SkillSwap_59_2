import { render, screen } from '@testing-library/react'
import { Textarea } from './Textarea'

describe('Textarea', () => {
  it('без ошибки не помечает поле и не показывает текст ошибки', () => {
    render(<Textarea label="Описание" errorText="Введите описание" />)
    const field = screen.getByRole('textbox', { name: 'Описание' })
    expect(field).not.toHaveAttribute('aria-invalid')
    expect(field).not.toHaveAttribute('aria-describedby')
    expect(screen.queryByText('Введите описание')).not.toBeInTheDocument()
  })

  it('с ошибкой помечает поле и связывает с ним текст ошибки', () => {
    render(<Textarea label="Описание" isError errorText="Введите описание" />)
    const field = screen.getByRole('textbox', { name: 'Описание' })
    expect(field).toHaveAttribute('aria-invalid', 'true')
    expect(field).toHaveAccessibleDescription('Введите описание')
  })

  it('добавляет ошибку к уже заданному aria-describedby', () => {
    render(
      <>
        <p id="hint">До 500 символов</p>
        <Textarea label="Описание" aria-describedby="hint" isError errorText="Введите описание" />
      </>,
    )
    const field = screen.getByRole('textbox', { name: 'Описание' })
    expect(field).toHaveAccessibleDescription('До 500 символов Введите описание')
  })

  it('после исправления убирает только ошибку', () => {
    const { rerender } = render(
      <>
        <p id="hint">До 500 символов</p>
        <Textarea label="Описание" aria-describedby="hint" isError errorText="Введите описание" />
      </>,
    )
    rerender(
      <>
        <p id="hint">До 500 символов</p>
        <Textarea label="Описание" aria-describedby="hint" />
      </>,
    )
    const field = screen.getByRole('textbox', { name: 'Описание' })
    expect(field).not.toHaveAttribute('aria-invalid')
    expect(field).toHaveAttribute('aria-describedby', 'hint')
    expect(screen.queryByText('Введите описание')).not.toBeInTheDocument()
  })
})
