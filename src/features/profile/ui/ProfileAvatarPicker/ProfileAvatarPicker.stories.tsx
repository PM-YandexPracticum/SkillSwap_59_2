import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { ProfileAvatarPicker } from './ProfileAvatarPicker'
import avatarExample from './assets/avatar-example.jpg'

const meta: Meta<typeof ProfileAvatarPicker> = {
  title: 'Features/Profile/ProfileAvatarPicker',
  component: ProfileAvatarPicker,
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof ProfileAvatarPicker>

const ProfileAvatarPickerExample = () => {
  const [file, setFile] = useState<File | null>(null)

  return <ProfileAvatarPicker avatarUrl={avatarExample} file={file} onChange={setFile} />
}

export const Default: Story = {
  render: () => <ProfileAvatarPickerExample />,
}
