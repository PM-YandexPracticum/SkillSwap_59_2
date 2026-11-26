import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import { RegisterPreview } from './RegisterPreview'

import skill01 from './assets/skill_01.png'
import skill02 from './assets/skill_02.png'
import skill03 from './assets/skill_03.png'
import skill04 from './assets/skill_04.png'
import skill05 from './assets/skill_05.png'
import skill06 from './assets/skill_06.png'
import defaultImage from './assets/default.png'

const skillAssets = [
  { url: skill01, name: 'skill_01.png' },
  { url: skill02, name: 'skill_02.png' },
  { url: skill03, name: 'skill_03.png' },
  { url: skill04, name: 'skill_04.png' },
  { url: skill05, name: 'skill_05.png' },
  { url: skill06, name: 'skill_06.png' },
]

async function urlToFile(url: string, filename: string): Promise<File> {
  const response = await fetch(url)
  const blob = await response.blob()
  return new File([blob], filename, { type: blob.type || 'image/png' })
}

const meta: Meta<typeof RegisterPreview> = {
  title: 'Features/Auth/RegisterPreview',
  component: RegisterPreview,
  tags: ['autodocs'],
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 1024,
      },
    },
  },
  args: {
    onEdit: fn(),
    onConfirm: fn(),
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Рисование акварелью',
    categoryName: 'Творчество и искусство',
    subcategoryName: 'Рисование и иллюстрации',
    description:
      'Привет! Я рисую и занимаюсь творчеством уже больше 10 лет от первых набросков в скетчбуках до профессиональных выставок и работы на заказ. Научу основам рисунка (и как не бояться чистого листа), владеть любимыми материалами, видеть пропорции.',
    images: [],
  },
  loaders: [
    async () => ({
      images: await Promise.all(skillAssets.map((item) => urlToFile(item.url, item.name))),
    }),
  ],
  render: (args, { loaded }) => <RegisterPreview {...args} images={loaded.images ?? args.images} />,
}

export const WithDefaultImage: Story = {
  args: {
    ...Default.args,
    images: [],
  },
  loaders: [
    async () => ({
      images: await Promise.all(
        [1, 2, 3, 4].map((index) => urlToFile(defaultImage, `default_${index}.png`)),
      ),
    }),
  ],
  render: (args, { loaded }) => <RegisterPreview {...args} images={loaded.images ?? args.images} />,
}

export const WithoutImages: Story = {
  args: {
    ...Default.args,
    images: [],
  },
}
