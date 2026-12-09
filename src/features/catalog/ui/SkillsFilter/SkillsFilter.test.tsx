import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Category } from '@/shared/types'
import { SkillsFilter } from './SkillsFilter'

const categories: Category[] = [
  {
    id: 1,
    name: 'Творчество и искусство',
    sort: 1,
    color: '#fff',
    subcategories: [
      {
        id: 11,
        name: 'Рисование',
        category_id: 1,
        category_name: 'Творчество и искусство',
        color: '#fff',
        sort: 1,
      },
      {
        id: 12,
        name: 'Фотография',
        category_id: 1,
        category_name: 'Творчество и искусство',
        color: '#fff',
        sort: 2,
      },
    ],
  },
]

const renderFilter = (onChange = vi.fn()) => {
  const Wrapper = () => {
    const [ids, setIds] = useState<number[]>([])
    return (
      <SkillsFilter
        categories={categories}
        selectedSubcategoryIds={ids}
        onChange={(next) => {
          onChange(next)
          setIds(next)
        }}
      />
    )
  }
  render(<Wrapper />)
  return onChange
}

describe('SkillsFilter', () => {
  it('щелчок по названию категории раскрывает список и не меняет выбор', async () => {
    const onChange = renderFilter()
    const nameButton = screen.getByRole('button', { name: 'Творчество и искусство' })

    expect(nameButton).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(nameButton)

    expect(nameButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('checkbox', { name: 'Рисование' })).not.toBeChecked()
    expect(onChange).not.toHaveBeenCalled()
  })

  it('название категории раскрывается и сворачивается с клавиатуры', async () => {
    renderFilter()
    const nameButton = screen.getByRole('button', { name: 'Творчество и искусство' })
    nameButton.focus()

    await userEvent.keyboard('{Enter}')
    expect(nameButton).toHaveAttribute('aria-expanded', 'true')

    await userEvent.keyboard(' ')
    expect(nameButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('квадратик категории выбирает все подкатегории', async () => {
    const onChange = renderFilter()

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Выбрать все: Творчество и искусство' }),
    )

    expect(onChange).toHaveBeenCalledWith([11, 12])
    expect(screen.getByRole('button', { name: 'Творчество и искусство' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })
})
