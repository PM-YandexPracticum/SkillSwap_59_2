import type { Meta, StoryObj } from '@storybook/react-vite'
import { ImageGallery } from './ImageGallery'

import skill01 from './assets/skill_01.png'
import skill02 from './assets/skill_02.png'
import skill03 from './assets/skill_03.png'
import skill04 from './assets/skill_04.png'
import skill05 from './assets/skill_05.png'
import skill06 from './assets/skill_06.png'
import defaultImage from './assets/default.png'

const meta = {
  title: 'UI Kit/ImageGallery',
  component: ImageGallery,
  tags: ['autodocs'],
  args: {
    title: 'Рисование акварелью',
    fallbackImage: defaultImage,
    images: [],
  },
  decorators: [
    (Story) => (
      <div style={{ width: 600, padding: 20 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ImageGallery>

export default meta
type Story = StoryObj<typeof meta>

const mockImages = [
  { url: skill01, id: '1' },
  { url: skill02, id: '2' },
  { url: skill03, id: '3' },
  { url: skill04, id: '4' },
  { url: skill05, id: '5' },
  { url: skill06, id: '6' },
]

export const Default: Story = {
  args: {
    images: mockImages,
    withNavigation: true,
  },
}

export const WithoutNavigation: Story = {
  args: {
    images: mockImages,
    withNavigation: false,
  },
}

export const SingleImage: Story = {
  args: {
    images: [{ url: skill01, id: '1' }],
    withNavigation: true,
  },
}

export const Empty: Story = {
  args: {
    images: [],
    withNavigation: true,
  },
}
