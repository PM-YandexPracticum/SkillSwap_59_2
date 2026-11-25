import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { AvatarPicker } from './AvatarPicker'

const meta: Meta<typeof AvatarPicker> = {
  title: 'Features/Auth/AvatarPicker',
  component: AvatarPicker,
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof AvatarPicker>

const AvatarPickerWithState = () => {
  const [avatar, setAvatar] = useState<File | null>(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
      <AvatarPicker value={avatar} onChange={setAvatar} />
      <div style={{ fontSize: '14px', color: '#253017' }}>
        Выбранный файл: <strong>{avatar ? avatar.name : 'не выбран'}</strong>
      </div>
    </div>
  )
}

export const Default: Story = {
  render: () => <AvatarPickerWithState />,
}
