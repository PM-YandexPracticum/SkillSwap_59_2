import { useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { Category, City } from '@/shared/types'
import { FiltersPanel } from './FiltersPanel'

type FiltersPanelProps = ComponentProps<typeof FiltersPanel>

const cities: City[] = [
  { id: 1, name: 'Москва' },
  { id: 2, name: 'Санкт-Петербург' },
  { id: 3, name: 'Новосибирск' },
  { id: 4, name: 'Екатеринбург' },
  { id: 5, name: 'Казань' },
  { id: 6, name: 'Нижний Новгород' },
  { id: 7, name: 'Челябинск' },
]

const categories: Category[] = [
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
        id: 25,
        name: 'Музыка и звук',
        category_id: 4,
        category_name: 'Творчество и искусство',
        color: '#F7E7F2',
        sort: 4,
      },
    ],
  },
]

const meta: Meta<typeof FiltersPanel> = {
  title: 'Features/Catalog/FiltersPanel',
  component: FiltersPanel,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ maxInlineSize: 324 }}>
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: function Render() {
    const [mode, setMode] = useState<FiltersPanelProps['mode']>('all')
    const [gender, setGender] = useState<FiltersPanelProps['gender']>('any')
    const [subcategoryIds, setSubcategoryIds] = useState<number[]>([])
    const [cityIds, setCityIds] = useState<number[]>([])

    const activeFiltersCount =
      (mode === 'all' ? 0 : 1) + (gender === 'any' ? 0 : 1) + subcategoryIds.length + cityIds.length

    const handleReset = () => {
      setMode('all')
      setGender('any')
      setSubcategoryIds([])
      setCityIds([])
    }

    return (
      <FiltersPanel
        categories={categories}
        cities={cities}
        mode={mode}
        selectedSubcategoryIds={subcategoryIds}
        gender={gender}
        selectedCityIds={cityIds}
        activeFiltersCount={activeFiltersCount}
        onModeChange={setMode}
        onSubcategoryIdsChange={setSubcategoryIds}
        onGenderChange={setGender}
        onCityIdsChange={setCityIds}
        onReset={handleReset}
      />
    )
  },
}
