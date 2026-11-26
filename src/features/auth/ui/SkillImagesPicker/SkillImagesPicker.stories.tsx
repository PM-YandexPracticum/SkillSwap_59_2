import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SkillImagesPicker } from './SkillImagesPicker'

const meta: Meta<typeof SkillImagesPicker> = {
  title: 'Features/Auth/SkillImagesPicker',
  component: SkillImagesPicker,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof SkillImagesPicker>

// Компонент-обертка для управления состоянием в Storybook
const SkillImagesPickerWithState = () => {
  const [files, setFiles] = useState<File[]>([])
  return <SkillImagesPicker files={files} onChange={setFiles} />
}

export const Default: Story = {
  render: () => <SkillImagesPickerWithState />,
}