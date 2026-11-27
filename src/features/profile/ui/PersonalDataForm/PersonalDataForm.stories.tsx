import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { useState } from 'react'
import type { City } from '@/shared/types'
import { PersonalDataForm } from './PersonalDataForm'
import type { PersonalDataFormProps, ProfileFormData } from './PersonalDataForm'

const meta: Meta<typeof PersonalDataForm> = {
  title: 'Features/Profile/PersonalDataForm',
  component: PersonalDataForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    isSaving: false,
    error: null,
    onSave: fn(),
  },
  argTypes: {
    isSaving: {
      control: 'boolean',
    },
    error: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof PersonalDataForm>

const cities: City[] = [
  { id: 1, name: 'Москва' },
  { id: 2, name: 'Санкт-Петербург' },
  { id: 3, name: 'Уфа' },
]

function PersonalDataFormExample(args: Partial<PersonalDataFormProps>) {
  const [data, setData] = useState<ProfileFormData>({
    email: 'Test@mail.com',
    name: 'Test',
    birth_date: '1991-10-28',
    gender: 'female',
    city_id: 1,
    about:
      'Люблю учиться новому, особенно если это можно делать за чашкой чая. Всегда готова пообщаться и обменяться чем-то интересным!',
  })

  return (
    <div style={{ width: 460 }}>
      <PersonalDataForm
        {...args}
        data={data}
        cities={cities}
        onChange={(patch) => setData((previous) => ({ ...previous, ...patch }))}
        onSave={args.onSave ?? fn()}
      />
    </div>
  )
}

export const Default: Story = {
  render: (args) => <PersonalDataFormExample {...args} />,
}
