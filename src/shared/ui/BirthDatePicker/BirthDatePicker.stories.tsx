import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { BirthDatePicker } from './BirthDatePicker'

const meta: Meta<typeof BirthDatePicker> = {
  title: 'Shared/UI/BirthDatePicker',
  component: BirthDatePicker,
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof BirthDatePicker>

const BirthDatePickerWithState = () => {
  const [dateValue, setDateValue] = useState<string>('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <BirthDatePicker value={dateValue} onChange={setDateValue} />
      <div style={{ fontSize: '14px', color: '#253017' }}>
        Значение для API: <strong>{dateValue || 'не выбрано'}</strong>
      </div>
    </div>
  );
};

export const Default: Story = {
  render: () => <BirthDatePickerWithState />,
};
