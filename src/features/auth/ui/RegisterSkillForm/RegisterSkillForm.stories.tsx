import type { Meta } from '@storybook/react'
import { useState } from 'react'
import type { Category, Subcategory } from '@/shared/types'
import { RegisterSkillForm, type SkillData } from './RegisterSkillForm'

const meta = {
  title: 'Auth/RegisterSkillForm',
  component: RegisterSkillForm,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof RegisterSkillForm>

export default meta

const subcategories: Subcategory[] = [
  { id: 101, name: 'Фотография', category_id: 1, category_name: 'Творчество и искусство', color: '#f7e7f2', sort: 1 },
  { id: 102, name: 'Рисование и иллюстрация', category_id: 1, category_name: 'Творчество и искусство', color: '#f7e7f2', sort: 2 },
  { id: 103, name: 'Видеомонтаж', category_id: 1, category_name: 'Творчество и искусство', color: '#f7e7f2', sort: 3 },
  { id: 201, name: 'Английский', category_id: 2, category_name: 'Иностранные языки', color: '#ebe5c5', sort: 1 },
  { id: 202, name: 'Французский', category_id: 2, category_name: 'Иностранные языки', color: '#ebe5c5', sort: 2 },
]

const categories: Category[] = [
  {
    id: 1,
    name: 'Творчество и искусство',
    sort: 1,
    color: '#f7e7f2',
    subcategories: subcategories.filter((sub) => sub.category_id === 1),
  },
  {
    id: 2,
    name: 'Иностранные языки',
    sort: 2,
    color: '#ebe5c5',
    subcategories: subcategories.filter((sub) => sub.category_id === 2),
  },
]

// Компонент с заглавной буквы — это React-компонент, хуки разрешены
const Example = () => {
  const [data, setData] = useState<SkillData>({
    skill_title: '',
    teach_subcategory_id: null,
    skill_description: '',
    skill_images: [],
  })

  return (
    <div style={{ width: 520 }}>
      <RegisterSkillForm
        data={data}
        categories={categories}
        subcategories={subcategories}
        onChange={(patch) => setData((previous) => ({ ...previous, ...patch }))}
        onBack={() => undefined}
        onNext={() => undefined}
      />
    </div>
  )
}

export const Default = {
  render: () => <Example />,
}