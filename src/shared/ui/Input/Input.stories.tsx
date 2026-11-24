import type { Meta, StoryObj } from '@storybook/react-vite'
import { EyeIcon, SearchIcon } from '../icons'
import { Input } from './Input'

const meta = {
  title: 'UI Kit/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    label: 'Имя',
    placeholder: 'Введите ваше имя',
    type: 'text',
    variant: 'default',
    disabled: false,
    isError: false,
    errorText: '',
  },
  argTypes: {
    variant: { control: 'select', options: ['default', 'search'] },
    type: { control: 'select', options: ['text', 'password', 'email', 'search'] },
    iconLeft: { control: false },
    iconRight: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 436 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Password: Story = {
  args: {
    label: 'Пароль',
    type: 'password',
    placeholder: 'Введите ваш пароль',
    iconRight: <EyeIcon size={24} />,
  },
}

export const Search: Story = {
  args: {
    label: 'Поиск навыков',
    variant: 'search',
    placeholder: 'Искать навык или область',
    iconLeft: <SearchIcon size={20} />,
  },
}

export const WithError: Story = {
  args: {
    label: 'Email',
    type: 'email',
    defaultValue: 'mail@',
    isError: true,
    errorText: 'Введите корректный email',
  },
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Мария' },
  parameters: {
    docs: {
      description: {
        story: 'Отдельного оформления disabled в макете нет, поле только не принимает ввод.',
      },
    },
  },
}
