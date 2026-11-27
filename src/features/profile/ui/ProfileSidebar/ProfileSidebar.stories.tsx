import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProfileSidebar, type ProfileSidebarItem } from './ProfileSidebar'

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
  render: function Render(args) {
    const [activeItem, setActiveItem] = useState<ProfileSidebarItem | undefined>(args.activeItem)

    return <ProfileSidebar {...args} activeItem={activeItem} onItemClick={setActiveItem} />
  },
}
