import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio } from './Radio'

const options = [
  { value: 'all', label: 'Всё' },
  { value: 'learn', label: 'Хочу научиться' },
  { value: 'teach', label: 'Могу научить' },
]

const fieldsetStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  border: 0,
  padding: 0,
} as const

const meta = {
  title: 'UI Kit/Radio',
  component: Radio,
  tags: ['autodocs'],
  args: {
    name: 'mode',
    disabled: false,
  },
} satisfies Meta<typeof Radio>

export default meta

type Story = StoryObj<typeof meta>

export const Group: Story = {
  render: function Render(args) {
    const [selected, setSelected] = useState('all')

    return (
      <fieldset style={fieldsetStyle}>
        <legend>Режим поиска</legend>
        {options.map((option) => (
          <Radio
            key={option.value}
            {...args}
            value={option.value}
            checked={selected === option.value}
            onChange={() => setSelected(option.value)}
          >
            {option.label}
          </Radio>
        ))}
      </fieldset>
    )
  },
}

export const Disabled: Story = {
  args: { name: 'disabled-mode', disabled: true },
  render: (args) => (
    <fieldset style={fieldsetStyle}>
      <legend>Неактивные варианты</legend>
      <Radio {...args} value="off">
        Не выбран
      </Radio>
      <Radio {...args} value="on" defaultChecked>
        Выбран
      </Radio>
    </fieldset>
  ),
}
