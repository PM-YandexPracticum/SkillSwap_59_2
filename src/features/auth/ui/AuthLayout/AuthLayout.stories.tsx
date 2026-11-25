import type { Meta, StoryObj } from '@storybook/react'
import { AuthLayout } from './AuthLayout'

const meta = {
  title: 'Features/AuthLayout',
  component: AuthLayout,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  args: {
    children: <p>Здесь будет форма</p>,
    onClose: () => {},
  },
  argTypes: {
    step: {
      control: 'select',
      options: [0, 1, 2, 3],
    },
    children: { control: false },
  },
} satisfies Meta<typeof AuthLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Login: Story = {
  name: 'Вход',
  args: { step: 0 },
}

export const Step1: Story = {
  name: 'Шаг 1',
  args: { step: 1 },
}

export const Step2: Story = {
  name: 'Шаг 2',
  args: { step: 2 },
}

export const Step3: Story = {
  name: 'Шаг 3',
  args: { step: 3 },
}
