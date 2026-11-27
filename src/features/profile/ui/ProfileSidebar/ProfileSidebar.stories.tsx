import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProfileSidebar } from './ProfileSidebar'

const meta = {
  title: 'Profile/ProfileSidebar',
  component: ProfileSidebar,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ProfileSidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    activeItem: 'personal',
  },
}
