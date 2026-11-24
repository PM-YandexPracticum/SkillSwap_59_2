import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { City } from '@/shared/types'
import { CitySelect } from './CitySelect'

const cities: City[] = [
  { id: 14, name: 'Воронеж' },
  { id: 4, name: 'Екатеринбург' },
  { id: 5, name: 'Казань' },
  { id: 12, name: 'Красноярск' },
  { id: 1, name: 'Москва' },
  { id: 6, name: 'Нижний Новгород' },
  { id: 3, name: 'Новосибирск' },
  { id: 9, name: 'Омск' },
  { id: 13, name: 'Пермь' },
  { id: 10, name: 'Ростов-на-Дону' },
  { id: 8, name: 'Самара' },
  { id: 2, name: 'Санкт-Петербург' },
  { id: 15, name: 'Саратов' },
  { id: 11, name: 'Уфа' },
  { id: 7, name: 'Челябинск' },
]

const meta = {
  title: 'Auth/CitySelect',
  component: CitySelect,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof CitySelect>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    cities,
    selectedCityId: null,
    onCityChange: () => {},
  },
  render: function Render(args) {
    const [selectedCityId, setSelectedCityId] = useState<number | null>(args.selectedCityId)

    return (
      <div style={{ width: '436px', maxWidth: '100%' }}>
        <CitySelect
          cities={args.cities}
          selectedCityId={selectedCityId}
          onCityChange={setSelectedCityId}
        />

        <p style={{ marginTop: '240px' }}>Выбранный ID: {selectedCityId ?? 'нет'}</p>
      </div>
    )
  },
}
