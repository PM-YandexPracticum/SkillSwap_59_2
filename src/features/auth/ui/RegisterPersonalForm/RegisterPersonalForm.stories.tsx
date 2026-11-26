import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import type { Category, City, Subcategory } from '@/shared/types';
import { RegisterPersonalForm } from './RegisterPersonalForm';
import type { PersonalData } from './RegisterPersonalForm';

const meta: Meta<typeof RegisterPersonalForm> = {
  title: 'Features/Auth/RegisterPersonalForm',
  component: RegisterPersonalForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof RegisterPersonalForm>;

const cities: City[] = [
  { id: 1, name: 'Москва' },
  { id: 2, name: 'Санкт-Петербург' },
  { id: 3, name: 'Уфа' },
];

const subcategories: Subcategory[] = [
  {
    id: 101,
    name: 'Английский язык',
    category_id: 1,
    category_name: 'Иностранные языки',
    color: '#ebe5c5',
    sort: 1,
  },
  {
    id: 102,
    name: 'Испанский язык',
    category_id: 1,
    category_name: 'Иностранные языки',
    color: '#ebe5c5',
    sort: 2,
  },
  {
    id: 201,
    name: 'Рисование и иллюстрация',
    category_id: 2,
    category_name: 'Творчество и искусство',
    color: '#f7e7f2',
    sort: 1,
  },
  {
    id: 202,
    name: 'Фотография',
    category_id: 2,
    category_name: 'Творчество и искусство',
    color: '#f7e7f2',
    sort: 2,
  },
];

const categories: Category[] = [
  {
    id: 1,
    name: 'Иностранные языки',
    sort: 1,
    color: '#ebe5c5',
    subcategories: subcategories.filter((s) => s.category_id === 1),
  },
  {
    id: 2,
    name: 'Творчество и искусство',
    sort: 2,
    color: '#f7e7f2',
    subcategories: subcategories.filter((s) => s.category_id === 2),
  },
];

function Example() {
  const [data, setData] = useState<PersonalData>({
    avatar: null,
    name: '',
    birth_date: '',
    gender: null,
    city_id: null,
    wanted_subcategory_ids: [],
  });

  return (
    <div style={{ width: 436 }}>
      <RegisterPersonalForm
        data={data}
        cities={cities}
        categories={categories}
        subcategories={subcategories}
        onChange={(patch) =>
          setData((previous) => ({ ...previous, ...patch }))
        }
        onBack={() => undefined}
        onNext={() => undefined}
      />
    </div>
  );
}

export const Default: Story = {
  render: () => <Example />,
};