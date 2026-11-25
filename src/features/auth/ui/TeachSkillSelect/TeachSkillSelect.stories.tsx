import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { TeachSkillSelect } from './TeachSkillSelect'
import type { Category, Subcategory } from '@/shared/types'

const meta = {
  title: 'Features/Auth/TeachSkillSelect',
  component: TeachSkillSelect,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    categories: [],
    subcategories: [],
    selectedSubcategoryId: null,
    onChange: fn(),
  },
  argTypes: {
    categories: { control: false },
    subcategories: { control: false },
    onChange: { control: false },
  },
} satisfies Meta<typeof TeachSkillSelect>

export default meta
type Story = StoryObj<typeof meta>

const mockSubcategories: Subcategory[] = [
  {
    id: 10,
    name: 'Управление проектами',
    category_id: 1,
    category_name: 'Бизнес и карьера',
    color: '#e8ecf7',
    sort: 1,
  },
  {
    id: 11,
    name: 'Маркетинг',
    category_id: 1,
    category_name: 'Бизнес и карьера',
    color: '#e8ecf7',
    sort: 2,
  },
  {
    id: 20,
    name: 'Английский язык',
    category_id: 2,
    category_name: 'Иностранные языки',
    color: '#ebe5c5',
    sort: 1,
  },
  {
    id: 21,
    name: 'Испанский язык',
    category_id: 2,
    category_name: 'Иностранные языки',
    color: '#ebe5c5',
    sort: 2,
  },
  {
    id: 30,
    name: 'Рисование',
    category_id: 3,
    category_name: 'Творчество и искусство',
    color: '#f7e7f2',
    sort: 1,
  },
]

const mockCategories: Category[] = [
  {
    id: 1,
    name: 'Бизнес и карьера',
    sort: 1,
    color: '#eee7f7',
    subcategories: mockSubcategories.filter((s) => s.category_id === 1),
  },
  {
    id: 2,
    name: 'Иностранные языки',
    sort: 2,
    color: '#ebe5c5',
    subcategories: mockSubcategories.filter((s) => s.category_id === 2),
  },
  {
    id: 3,
    name: 'Творчество и искусство',
    sort: 3,
    color: '#f7e7f2',
    subcategories: mockSubcategories.filter((s) => s.category_id === 3),
  },
]

export const Default: Story = {
  render: function Render() {
    const [subcategoryId, setSubcategoryId] = useState<number | null>(null)

    return (
      <div style={{ width: 400 }}>
        <TeachSkillSelect
          categories={mockCategories}
          subcategories={mockSubcategories}
          selectedSubcategoryId={subcategoryId}
          onChange={setSubcategoryId}
        />
        <div style={{ marginTop: 24, padding: 12, background: '#eee', borderRadius: 8 }}>
          <strong>Выбранный ID подкатегории:</strong> {subcategoryId ?? 'null'}
        </div>
      </div>
    )
  },
}

export const WithPreselectedSubcategory: Story = {
  render: function Render() {
    const [subcategoryId, setSubcategoryId] = useState<number | null>(20)

    return (
      <div style={{ width: 400 }}>
        <TeachSkillSelect
          categories={mockCategories}
          subcategories={mockSubcategories}
          selectedSubcategoryId={subcategoryId}
          onChange={setSubcategoryId}
        />
        <div style={{ marginTop: 24, padding: 12, background: '#eee', borderRadius: 8 }}>
          <strong>Выбранный ID подкатегории:</strong> {subcategoryId ?? 'null'}
        </div>
      </div>
    )
  },
}
