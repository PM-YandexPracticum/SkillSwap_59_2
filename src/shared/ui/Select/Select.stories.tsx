import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Select } from './Select'

const meta = {
  title: 'UI Kit/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    options: [
      { value: 'male', label: 'Мужской' },
      { value: 'female', label: 'Женский' },
    ],
    value: '',
    placeholder: 'Не указан',
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    options: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ minBlockSize: 200 }}>
        <Story />
      </div>
    ),
  ],
  render: function Render(args) {
    const [, updateArgs] = useArgs()

    const handleChange = (value: string) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <Select {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Selected: Story = {
  args: { value: 'female' },
}

export const Disabled: Story = {
  args: { disabled: true },
}
