import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Tag, type TagVariant } from './Tag'

const variants: TagVariant[] = ['yellow', 'green', 'blue', 'pink', 'purple', 'grey', 'peach']

const rowStyle = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 } as const

const meta = {
  title: 'UI Kit/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: {
    children: 'Иностранные языки',
    variant: 'grey',
    size: 'md',
    isClosable: false,
    onClose: fn(),
  },
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
  },
} satisfies Meta<typeof Tag>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div style={rowStyle}>
      {variants.map((variant) => (
        <Tag key={variant} {...args} variant={variant}>
          {variant}
        </Tag>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div style={rowStyle}>
      <Tag {...args} size="md">
        md — для карточек
      </Tag>
      <Tag {...args} size="sm">
        sm — для фильтров
      </Tag>
    </div>
  ),
}

export const Closable: Story = {
  args: { isClosable: true, children: 'Английский' },
}
