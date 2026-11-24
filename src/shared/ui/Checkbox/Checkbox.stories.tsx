import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Checkbox } from './Checkbox'

const columnStyle = { display: 'flex', flexDirection: 'column', gap: 12 } as const

const meta = {
  title: 'UI Kit/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: {
    children: 'Иностранные языки',
    checked: false,
    indeterminate: false,
    disabled: false,
    onChange: fn(),
  },
  render: function Render(args) {
    const [, updateArgs] = useArgs()

    const handleChange = (checked: boolean) => {
      args.onChange?.(checked)
      updateArgs({ checked, indeterminate: false })
    }

    return <Checkbox {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Checked: Story = {
  args: { checked: true },
}

export const Indeterminate: Story = {
  args: { indeterminate: true, children: 'Все категории' },
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <div style={columnStyle}>
      <Checkbox {...args} checked={false}>
        Не выбран
      </Checkbox>
      <Checkbox {...args} checked>
        Выбран
      </Checkbox>
    </div>
  ),
}
