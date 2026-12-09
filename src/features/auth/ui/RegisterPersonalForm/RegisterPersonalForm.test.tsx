import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RegisterPersonalForm, type PersonalData } from './RegisterPersonalForm'

const emptyData: PersonalData = {
  avatar: null,
  name: '',
  birth_date: '',
  gender: null,
  city_id: null,
  wanted_subcategory_ids: [],
}

const renderForm = () => {
  const onNext = vi.fn()

  render(
    <RegisterPersonalForm
      data={emptyData}
      cities={[{ id: 1, name: 'Москва' }]}
      categories={[]}
      subcategories={[]}
      onChange={vi.fn()}
      onBack={vi.fn()}
      onNext={onNext}
    />,
  )

  return { onNext }
}

const getFields = () => ({
  birthDate: screen.getByPlaceholderText('дд.мм.гггг'),
  city: screen.getByRole('textbox', { name: 'Город' }),
  subcategory: screen
    .getByText('Подкатегория навыка, которому хотите научиться')
    .parentElement!.querySelector('button')!,
})

const expectLinkedError = (field: HTMLElement, text: string) => {
  expect(field).toHaveAttribute('aria-invalid', 'true')
  const ids = field.getAttribute('aria-describedby')?.split(' ') ?? []
  const descriptions = ids.map((id) => document.getElementById(id)?.textContent)
  expect(descriptions).toContain(text)
}

describe('RegisterPersonalForm', () => {
  it('до отправки поля без пометки ошибки', () => {
    renderForm()

    Object.values(getFields()).forEach((field) => {
      expect(field).not.toHaveAttribute('aria-invalid')
      expect(field).not.toHaveAttribute('aria-describedby')
    })
  })

  it('после пустой отправки отмечает поля и связывает их с текстом ошибки', async () => {
    const user = userEvent.setup()
    const { onNext } = renderForm()

    await user.click(screen.getByRole('button', { name: 'Продолжить' }))

    const { birthDate, city, subcategory } = getFields()
    expectLinkedError(birthDate, 'Укажите дату рождения')
    expectLinkedError(city, 'Выберите город')
    expectLinkedError(subcategory, 'Выберите хотя бы одну подкатегорию')
    expect(onNext).not.toHaveBeenCalled()
  })
})
