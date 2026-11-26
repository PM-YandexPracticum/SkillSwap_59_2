import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { Category, Subcategory } from '@/shared/types'
import { WantedSkillsSelect } from './WantedSkillsSelect'

const subcategories: Subcategory[] = [
  {
    id: 1,
    name: 'Управление командой',
    category_id: 1,
    category_name: 'Бизнес и карьера',
    color: '#E7F2F6',
    sort: 1,
  },
  {
    id: 2,
    name: 'Маркетинг и реклама',
    category_id: 1,
    category_name: 'Бизнес и карьера',
    color: '#E7F2F6',
    sort: 2,
  },
  {
    id: 6,
    name: 'Тайм-менеджмент',
    category_id: 1,
    category_name: 'Бизнес и карьера',
    color: '#E7F2F6',
    sort: 6,
  },
  {
    id: 9,
    name: 'Английский',
    category_id: 2,
    category_name: 'Иностранные языки',
    color: '#EBE5C5',
    sort: 1,
  },
  {
    id: 10,
    name: 'Французский',
    category_id: 2,
    category_name: 'Иностранные языки',
    color: '#EBE5C5',
    sort: 2,
  },
  {
    id: 15,
    name: 'Подготовка к экзаменам (IELTS, TOEFL)',
    category_id: 2,
    category_name: 'Иностранные языки',
    color: '#EBE5C5',
    sort: 7,
  },
  {
    id: 36,
    name: 'Йога и медитация',
    category_id: 6,
    category_name: 'Здоровье и лайфстайл',
    color: '#E9F7E7',
    sort: 1,
  },
  {
    id: 37,
    name: 'Питание и ЗОЖ',
    category_id: 6,
    category_name: 'Здоровье и лайфстайл',
    color: '#E9F7E7',
    sort: 2,
  },
  {
    id: 38,
    name: 'Ментальное здоровье',
    category_id: 6,
    category_name: 'Здоровье и лайфстайл',
    color: '#E9F7E7',
    sort: 3,
  },
]

const categories: Category[] = [
  {
    id: 1,
    name: 'Бизнес и карьера',
    sort: 1,
    color: '#E7F2F6',
    subcategories: subcategories.filter((subcategory) => subcategory.category_id === 1),
  },
  {
    id: 2,
    name: 'Иностранные языки',
    sort: 2,
    color: '#EBE5C5',
    subcategories: subcategories.filter((subcategory) => subcategory.category_id === 2),
  },
  {
    id: 6,
    name: 'Здоровье и лайфстайл',
    sort: 6,
    color: '#E9F7E7',
    subcategories: subcategories.filter((subcategory) => subcategory.category_id === 6),
  },
]

const meta = {
  title: 'Auth/WantedSkillsSelect',
  component: WantedSkillsSelect,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof WantedSkillsSelect>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    categories,
    subcategories,
    selectedSubcategoryIds: [],
    onChange: () => {},
  },
  render: function Render(args) {
    const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState<number[]>(
      args.selectedSubcategoryIds,
    )

    return (
      <div style={{ width: '436px', maxWidth: '100%' }}>
        <WantedSkillsSelect
          categories={args.categories}
          subcategories={args.subcategories}
          selectedSubcategoryIds={selectedSubcategoryIds}
          onChange={setSelectedSubcategoryIds}
        />

        <p style={{ marginTop: '240px' }}>Выбранные ID: {JSON.stringify(selectedSubcategoryIds)}</p>
      </div>
    )
  },
}
