import type { Meta, StoryObj } from '@storybook/react-vite'
import { CloseIcon } from '../icons'
import { Button } from './Button'

const rowStyle = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 } as const

const meta = {
  title: 'UI Kit/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Кнопка',
    variant: 'primary',
    disabled: false,
    isFullWidth: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'text'],
    },
    iconLeft: { control: false },
    iconRight: { control: false },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div style={rowStyle}>
      <Button {...args} variant="primary">
        Primary
      </Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="tertiary">
        Tertiary
      </Button>
      <Button {...args} variant="text">
        Text
      </Button>
    </div>
  ),
}

export const WithIcons: Story = {
  render: (args) => (
    <div style={rowStyle}>
      <Button {...args} iconLeft={<CloseIcon size={24} />}>
        Иконка слева
      </Button>
      <Button {...args} iconRight={<CloseIcon size={24} />}>
        Иконка справа
      </Button>
      <Button {...args} variant="secondary" iconRight={<CloseIcon size={24} />}>
        Закрыть
      </Button>
    </div>
  ),
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <div style={rowStyle}>
      <Button {...args} variant="primary">
        Primary
      </Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="tertiary" iconRight={<CloseIcon size={24} />}>
        Tertiary с иконкой
      </Button>
      <Button {...args} variant="text">
        Text
      </Button>
    </div>
  ),
}

export const FullWidth: Story = {
  args: { isFullWidth: true, children: 'Сохранить' },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 436 }}>
        <Story />
      </div>
    ),
  ],
}
