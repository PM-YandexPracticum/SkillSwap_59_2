import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { Radio } from './Radio'

describe('Radio', () => {
  it('отображает подпись рядом с переключателем', () => {
    render(
      <Radio name="gender" value="any">
        Не имеет значения
      </Radio>,
    )
    expect(screen.getByRole('radio', { name: 'Не имеет значения' })).toBeInTheDocument()
  })

  it('по умолчанию не выбран', () => {
    render(
      <Radio name="gender" value="male">
        Мужской
      </Radio>,
    )
    expect(screen.getByRole('radio', { name: 'Мужской' })).not.toBeChecked()
  })

  it('отмечает выбранный вариант', () => {
    render(
      <Radio name="gender" value="any" checked onChange={vi.fn()}>
        Не имеет значения
      </Radio>,
    )
    expect(screen.getByRole('radio', { name: 'Не имеет значения' })).toBeChecked()
  })

  it('вызывает onChange при клике по подписи', () => {
    const onChange = vi.fn()
    render(
      <Radio name="gender" value="female" checked={false} onChange={onChange}>
        Женский
      </Radio>,
    )
    fireEvent.click(screen.getByText('Женский'))
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('передаёт disabled на нативный input', () => {
    render(
      <Radio name="gender" value="female" disabled onChange={vi.fn()}>
        Женский
      </Radio>,
    )
    expect(screen.getByRole('radio', { name: 'Женский' })).toBeDisabled()
  })

  it('переключает варианты одной группы по name', () => {
    render(
      <>
        <Radio name="gender" value="any" defaultChecked>
          Не имеет значения
        </Radio>
        <Radio name="gender" value="male">
          Мужской
        </Radio>
      </>,
    )
    const any = screen.getByRole('radio', { name: 'Не имеет значения' })
    const male = screen.getByRole('radio', { name: 'Мужской' })

    expect(any).toBeChecked()
    fireEvent.click(male)
    expect(male).toBeChecked()
    expect(any).not.toBeChecked()
  })

  it('пробрасывает ref, value и фиксирует type="radio"', () => {
    const ref = createRef<HTMLInputElement>()
    render(
      <Radio ref={ref} name="gender" value="any" data-testid="gender-any">
        Не имеет значения
      </Radio>,
    )
    expect(ref.current).toBeInstanceOf(HTMLInputElement)
    expect(ref.current).toHaveAttribute('type', 'radio')
    expect(ref.current).toHaveAttribute('value', 'any')
    expect(screen.getByTestId('gender-any')).toBe(ref.current)
  })
})