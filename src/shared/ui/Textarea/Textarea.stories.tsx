import type { Meta, StoryObj } from '@storybook/react-vite'
import { EditIcon } from '../icons'
import { Textarea } from './Textarea'

const meta = {
  title: 'UI Kit/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    label: 'О себе',
    placeholder: 'Расскажите немного о себе',
    rows: 4,
    disabled: false,
  },
  argTypes: {
    icon: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 436 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithIcon: Story = {
  args: { icon: <EditIcon size={24} /> },
}

export const SixRows: Story = {
  args: { rows: 6 },
}

export const WithError: Story = {
  args: {
    label: 'Описание',
    placeholder: 'Коротко опишите, чему можете научить',
    isError: true,
    errorText: 'Введите описание',
  },
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Люблю учиться новому и делиться знаниями.' },
  parameters: {
    docs: {
      description: {
        story: 'Отдельного оформления disabled в макете нет, поле только не принимает ввод.',
      },
    },
  },
}
