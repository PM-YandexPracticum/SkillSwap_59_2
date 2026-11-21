import { render, screen } from '@testing-library/react'
import { Input } from './Input'

describe('Input', () => {
  it('связывает видимую подпись с полем', () => {
    render(<Input label="Email" type="email" />)
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument()
  })

  it('даёт полю поиска название из скрытой подписи', () => {
    render(<Input variant="search" label="Поиск навыков" />)
    expect(screen.getByRole('searchbox', { name: 'Поиск навыков' })).toBeInTheDocument()
  })

  it('берёт название из aria-label, если подписи нет', () => {
    render(<Input aria-label="Имя" />)
    expect(screen.getByRole('textbox', { name: 'Имя' })).toBeInTheDocument()
  })
})
