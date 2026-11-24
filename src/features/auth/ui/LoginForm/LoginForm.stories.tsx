import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { LoginForm } from './LoginForm'

const meta: Meta<typeof LoginForm> = {
  title: 'Features/Auth/LoginForm',
  component: LoginForm,
  tags: ['autodocs'],
  args: {
    onSubmit: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '400px', margin: '20px auto' }}>
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    isLoading: false,
    error: null,
  },
}

export const Loading: Story = {
  args: {
    isLoading: true,
    error: null,
  },
}

export const WithError: Story = {
  args: {
    isLoading: false,
    error: 'Неверный email или пароль',
  },
}
