import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import { useState } from 'react';
import type { City } from '@/shared/types';
import { PersonalDataForm } from './PersonalDataForm';
import type { ProfileFormData } from './PersonalDataForm';

const meta: Meta<typeof PersonalDataForm> = {
  title: 'Features/Profile/PersonalDataForm',
  component: PersonalDataForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof PersonalDataForm>;

const cities: City[] = [
  { id: 1, name: 'Москва' },
  { id: 2, name: 'Санкт-Петербург' },
  { id: 3, name: 'Уфа' },
];

const onSaveMock = fn();

function PersonalDataFormExample() {
  const [data, setData] = useState<ProfileFormData>({
    email: 'Mariia@gmail.com',
    name: 'Мария',
    birth_date: '1995-10-28',
    gender: 'female',
    city_id: 1,
    about:
      'Люблю учиться новому, особенно если это можно делать за чаем и в пижаме. Всегда готова пообщаться и обменяться чем-то интересным!',
  });

  return (
    <div style={{ width: 460 }}>
      <PersonalDataForm
        data={data}
        cities={cities}
        onChange={(patch) =>
          setData((previous) => ({ ...previous, ...patch }))
        }
        onSave={onSaveMock}
      />
    </div>
  );
}

export const Default: Story = {
  render: () => <PersonalDataFormExample />,
};

