import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SkillsFilter } from './SkillsFilter'
import type { Category } from '@/shared/types'

const meta = {
  title: 'Features/Catalog/SkillsFilter',
  component: SkillsFilter,
  tags: ['autodocs'],
  args: {
    categories: [],
    selectedSubcategoryIds: [],
    onChange: fn(),
  },
  argTypes: {
    categories: { control: false },
    selectedSubcategoryIds: { control: false },
    onChange: { control: false },
  },
} satisfies Meta<typeof SkillsFilter>

export default meta
type Story = StoryObj<typeof meta>

const mockCategories: Category[] = [
  {
    id: 1,
    name: 'Бизнес и карьера',
    sort: 1,
    color: '#E7F2F6',
    subcategories: [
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
        id: 3,
        name: 'Продажи и переговоры',
        category_id: 1,
        category_name: 'Бизнес и карьера',
        color: '#E7F2F6',
        sort: 3,
      },
      {
        id: 4,
        name: 'Личный бренд',
        category_id: 1,
        category_name: 'Бизнес и карьера',
        color: '#E7F2F6',
        sort: 4,
      },
    ],
  },
  {
    id: 2,
    name: 'Иностранные языки',
    sort: 2,
    color: '#EBE5C5',
    subcategories: [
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
        id: 11,
        name: 'Испанский',
        category_id: 2,
        category_name: 'Иностранные языки',
        color: '#EBE5C5',
        sort: 3,
      },
    ],
  },
  {
    id: 3,
    name: 'Дом и уют',
    sort: 3,
    color: '#FAEBD7',
    subcategories: [
      {
        id: 16,
        name: 'Уборка и организация',
        category_id: 3,
        category_name: 'Дом и уют',
        color: '#FAEBD7',
        sort: 1,
      },
      {
        id: 17,
        name: 'Домашние финансы',
        category_id: 3,
        category_name: 'Дом и уют',
        color: '#FAEBD7',
        sort: 2,
      },
      {
        id: 18,
        name: 'Приготовление еды',
        category_id: 3,
        category_name: 'Дом и уют',
        color: '#FAEBD7',
        sort: 3,
      },
    ],
  },
  {
    id: 4,
    name: 'Творчество и искусство',
    sort: 4,
    color: '#F7E7F2',
    subcategories: [
      {
        id: 22,
        name: 'Рисование и иллюстрация',
        category_id: 4,
        category_name: 'Творчество и искусство',
        color: '#F7E7F2',
        sort: 1,
      },
      {
        id: 23,
        name: 'Фотография',
        category_id: 4,
        category_name: 'Творчество и искусство',
        color: '#F7E7F2',
        sort: 2,
      },
      {
        id: 24,
        name: 'Видеомонтаж',
        category_id: 4,
        category_name: 'Творчество и искусство',
        color: '#F7E7F2',
        sort: 3,
      },
      {
        id: 25,
        name: 'Музыка и звук',
        category_id: 4,
        category_name: 'Творчество и искусство',
        color: '#F7E7F2',
        sort: 4,
      },
    ],
  },
  {
    id: 5,
    name: 'Образование и развитие',
    sort: 5,
    color: '#EAEAF8',
    subcategories: [
      {
        id: 30,
        name: 'Личностное развитие',
        category_id: 5,
        category_name: 'Образование и развитие',
        color: '#EAEAF8',
        sort: 1,
      },
      {
        id: 31,
        name: 'Навыки обучения',
        category_id: 5,
        category_name: 'Образование и развитие',
        color: '#EAEAF8',
        sort: 2,
      },
      {
        id: 32,
        name: 'Когнитивные техники',
        category_id: 5,
        category_name: 'Образование и развитие',
        color: '#EAEAF8',
        sort: 3,
      },
    ],
  },
  {
    id: 6,
    name: 'Здоровье и лайфстайл',
    sort: 6,
    color: '#E9F7E7',
    subcategories: [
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
    ],
  },
]

const DefaultStoryComponent = () => {
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState<number[]>([])

  return (
    <div style={{ maxWidth: 400, padding: 20 }}>
      <SkillsFilter
        categories={mockCategories}
        selectedSubcategoryIds={selectedSubcategoryIds}
        onChange={setSelectedSubcategoryIds}
      />

      <div
        style={{ marginTop: 24, padding: 12, background: '#eee', borderRadius: 8, fontSize: 14 }}
      >
        <strong>Выбранные ID подкатегорий:</strong>
        <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
          {JSON.stringify(selectedSubcategoryIds, null, 2)}
        </pre>
      </div>
    </div>
  )
}

export const Default: Story = {
  render: () => <DefaultStoryComponent />,
}
