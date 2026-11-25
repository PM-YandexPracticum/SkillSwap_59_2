import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { RegisterAccountForm } from './RegisterAccountForm'

const meta: Meta<typeof RegisterAccountForm> = {
  title: 'Features/Auth/RegisterAccountForm',
  component: RegisterAccountForm,
  tags: ['autodocs'],
  args: {
    onNext: fn(),
    onLoginClick: fn(),
  },
  argTypes: {
    error: { control: 'text' },
  },
  decorators: [
    (Story) => (
      <div style={{ maxInlineSize: 436 }}>
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: function Render(args) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    return (
      <RegisterAccountForm
        {...args}
        email={email}
        password={password}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
      />
    )
  },
}
