import { render, screen } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('по умолчанию не отправляет форму', () => {
    render(<Button>Закрыть</Button>)
    expect(screen.getByRole('button', { name: 'Закрыть' })).toHaveAttribute('type', 'button')
  })

  it('сохраняет переданный type', () => {
    render(<Button type="submit">Сохранить</Button>)
    expect(screen.getByRole('button', { name: 'Сохранить' })).toHaveAttribute('type', 'submit')
  })

  it('не добавляет подпись иконки к названию кнопки', () => {
    render(
      <Button
        iconRight={
          <svg>
            <title>Крестик</title>
          </svg>
        }
      >
        Закрыть
      </Button>,
    )
    expect(screen.getByRole('button', { name: 'Закрыть' })).toBeInTheDocument()
  })
})
