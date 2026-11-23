import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { Tag } from './Tag'

describe('Tag', () => {
  it('отображает текст навыка', () => {
    render(<Tag>Английский язык</Tag>)
    expect(screen.getByText('Английский язык')).toBeInTheDocument()
  })

  it('не показывает крестик по умолчанию', () => {
    render(<Tag>Москва</Tag>)
    expect(screen.queryByRole('button', { name: 'Убрать' })).not.toBeInTheDocument()
  })

  it('показывает крестик с доступным названием при isClosable', () => {
    render(<Tag isClosable>Москва</Tag>)
    expect(screen.getByRole('button', { name: 'Убрать' })).toBeInTheDocument()
  })

  it('вызывает onClose при клике на крестик', () => {
    const onClose = vi.fn()
    render(
      <Tag isClosable onClose={onClose}>
        Москва
      </Tag>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Убрать' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('не передаёт клик по крестику самому тегу', () => {
    const onClose = vi.fn()
    const onClick = vi.fn()
    render(
      <Tag isClosable onClose={onClose} onClick={onClick}>
        Москва
      </Tag>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Убрать' }))
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('применяет цвет, переданный с бекенда', () => {
    render(<Tag color="#ebe5c5">Английский язык</Tag>)
    expect(screen.getByText('Английский язык')).toHaveStyle({ backgroundColor: '#ebe5c5' })
  })

  it('пробрасывает ref и стандартные атрибуты', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Tag ref={ref} data-testid="skill-tag">
        Москва
      </Tag>,
    )
    expect(ref.current).toBeInstanceOf(HTMLSpanElement)
    expect(screen.getByTestId('skill-tag')).toBe(ref.current)
  })
})