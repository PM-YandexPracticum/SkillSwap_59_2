import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { ActiveFilters, type ActiveFilterItem } from './ActiveFilters'

const INITIAL_FILTERS: ActiveFilterItem[] = [
  { id: 'role-learn', label: 'Хочу научиться' },
  { id: 'skill-english', label: 'Английский' },
  { id: 'skill-music', label: 'Музыка и звук' },
  { id: 'skill-paint', label: 'Рисование акварелью' },
  { id: 'skill-manage', label: 'Менеджмент' },
]

const meta: Meta<typeof ActiveFilters> = {
  title: 'Features/Catalog/ActiveFilters',
  component: ActiveFilters,
  tags: ['autodocs'],
  parameters: {
    backgrounds: {
      default: 'gray',
      values: [{ name: 'gray', value: '#f9faf7' }],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const InteractiveActiveFilters = () => {
  const [items, setItems] = useState<ActiveFilterItem[]>(INITIAL_FILTERS)

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return <ActiveFilters items={items} onRemove={handleRemove} />
}

export const Interactive: Story = {
  render: () => <InteractiveActiveFilters />,
}
