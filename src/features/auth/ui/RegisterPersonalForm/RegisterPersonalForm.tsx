import React, { useState } from 'react'
import type { Category, City, Gender, Subcategory } from '@/shared/types'
import { Input } from '@/shared/ui/Input/Input'
import { Select } from '@/shared/ui/Select/Select'
import type { SelectOption } from '@/shared/ui/Select/Select'
import { Button } from '@/shared/ui/Button/Button'
import { BirthDatePicker } from '@/shared/ui/BirthDatePicker'
import { AvatarPicker } from '../AvatarPicker'
import { CitySelect } from '../CitySelect/CitySelect'
import { WantedSkillsSelect } from '../WantedSkillsSelect/WantedSkillsSelect'

import styles from './RegisterPersonalForm.module.css'

export type PersonalData = {
  avatar: File | null
  name: string
  birth_date: string
  gender: Gender
  city_id: number | null
  wanted_subcategory_ids: number[]
}

export type RegisterPersonalFormProps = {
  data: PersonalData
  cities: City[]
  categories: Category[]
  subcategories: Subcategory[]
  onChange: (patch: Partial<PersonalData>) => void
  onBack: () => void
  onNext: () => void
}

type FormErrors = {
  name?: string
  birth_date?: string
  city_id?: string
  wanted_subcategory_ids?: string
}

const GENDER_OPTIONS: SelectOption[] = [
  { value: '', label: 'Не указан' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
]

export const RegisterPersonalForm: React.FC<RegisterPersonalFormProps> = ({
  data,
  cities,
  categories,
  subcategories,
  onChange,
  onBack,
  onNext,
}) => {
  const [errors, setErrors] = useState<FormErrors>({})

  // Временное состояние категории до подключения готового WantedSkillsSelect
  // const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');

  const handleGenderChange = (value: string) => {
    const gender: Gender = value === 'male' || value === 'female' ? value : null
    onChange({ gender })
  }

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}

    if (!data.name.trim()) {
      nextErrors.name = 'Введите ваше имя'
    }

    if (!data.birth_date) {
      nextErrors.birth_date = 'Укажите дату рождения'
    }

    if (data.city_id === null) {
      nextErrors.city_id = 'Выберите город'
    }

    if (data.wanted_subcategory_ids.length === 0) {
      nextErrors.wanted_subcategory_ids = 'Выберите хотя бы одну подкатегорию'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (validate()) {
      onNext()
    }
  }

  // // Временные опции для проверки в Storybook до готовности WantedSkillsSelect
  // const categoryOptions: SelectOption[] = categories.map((cat) => ({
  //   value: String(cat.id),
  //   label: cat.name,
  // }));

  // const subcategoryOptions: SelectOption[] = subcategories
  //   .filter((sub) => String(sub.category_id) === selectedCategoryId)
  //   .map((sub) => ({
  //     value: String(sub.id),
  //     label: sub.name,
  //   }));

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.avatarSection}>
        <AvatarPicker value={data.avatar} onChange={(avatar) => onChange({ avatar })} />
      </div>

      <div className={styles.fields}>
        <Input
          label="Имя"
          placeholder="Введите ваше имя"
          value={data.name}
          onChange={(e) => {
            onChange({ name: e.target.value })
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
          }}
          isError={Boolean(errors.name)}
          errorText={errors.name}
        />

        <div className={styles.row}>
          <div className={`${styles.fieldGroup} ${errors.birth_date ? styles.fieldError : ''}`}>
            <span className={styles.label}>Дата рождения</span>
            <BirthDatePicker
              value={data.birth_date}
              onChange={(birth_date) => {
                onChange({ birth_date })
                if (errors.birth_date) {
                  setErrors((prev) => ({ ...prev, birth_date: undefined }))
                }
              }}
            />
            {errors.birth_date && <p className={styles.errorText}>{errors.birth_date}</p>}
          </div>

          <div className={styles.fieldGroup}>
            <span className={styles.label}>Пол</span>
            <Select
              options={GENDER_OPTIONS}
              value={data.gender ?? ''}
              onChange={handleGenderChange}
              placeholder="Не указан"
            />
          </div>
        </div>

        <div className={`${styles.fieldGroup} ${errors.city_id ? styles.fieldError : ''}`}>
          <CitySelect
            cities={cities}
            selectedCityId={data.city_id}
            onCityChange={(city_id) => {
              onChange({ city_id })
              if (errors.city_id) {
                setErrors((prev) => ({ ...prev, city_id: undefined }))
              }
            }}
          />
          {errors.city_id && <p className={styles.errorText}>{errors.city_id}</p>}
        </div>

        <div
          className={`${styles.fieldGroup} ${errors.wanted_subcategory_ids ? styles.skillsError : ''}`}
        >
          <WantedSkillsSelect
            categories={categories}
            subcategories={subcategories}
            selectedSubcategoryIds={data.wanted_subcategory_ids}
            onChange={(wanted_subcategory_ids) => {
              onChange({ wanted_subcategory_ids })
              if (errors.wanted_subcategory_ids) {
                setErrors((prev) => ({
                  ...prev,
                  wanted_subcategory_ids: undefined,
                }))
              }
            }}
          />
          {errors.wanted_subcategory_ids && (
            <p className={styles.errorText}>{errors.wanted_subcategory_ids}</p>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="secondary" isFullWidth onClick={onBack}>
          Назад
        </Button>
        <Button type="submit" variant="primary" isFullWidth>
          Продолжить
        </Button>
      </div>
    </form>
  )
}
