import React, { useState, useRef, useEffect } from 'react'
import type { City, Gender, ProfileUpdate } from '@/shared/types'
import { Input } from '@/shared/ui/Input'
import { Select } from '@/shared/ui/Select'
import { CitySelect } from '@/features/auth/ui/CitySelect'
import type { SelectOption } from '@/shared/ui/Select/Select'
import { Textarea } from '@/shared/ui/Textarea'
import { Button } from '@/shared/ui/Button'
import { BirthDatePicker } from '@/shared/ui/BirthDatePicker'
import { EditIcon, EyeIcon } from '@/shared/ui/icons'
import { isValidEmail, normalizeEmail } from '@/shared/lib/email'

import styles from './PersonalDataForm.module.css'

export type ProfileFormData = Required<Omit<ProfileUpdate, 'password'>> & { password?: string }

export type PersonalDataFormProps = {
  data: ProfileFormData
  cities: City[]
  onChange: (patch: ProfileUpdate) => void
  onSave: () => void
  isSaving?: boolean
  error?: string | null
}

type FormErrors = {
  email?: string
  name?: string
  password?: string
}

const GENDER_OPTIONS: SelectOption[] = [
  { value: '', label: 'Не указан' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
]

const MIN_PASSWORD_LENGTH = 8

export const PersonalDataForm: React.FC<PersonalDataFormProps> = ({
  data,
  cities,
  onChange,
  onSave,
  isSaving = false,
  error = null,
}) => {
  const [errors, setErrors] = useState<FormErrors>({})
  const [isPasswordOpen, setIsPasswordOpen] = useState(false)
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const wasSavingRef = useRef(false)

  useEffect(() => {
    if (wasSavingRef.current && !isSaving && !error) {
      setIsPasswordOpen(false)
      setIsPasswordVisible(false)
      onChange({ password: undefined })
    }
    wasSavingRef.current = isSaving
  }, [isSaving, error, onChange])

  const handleGenderChange = (value: string) => {
    const gender: Gender = value === 'male' || value === 'female' ? value : null
    onChange({ gender })
  }

  const handleTogglePassword = () => {
    if (isPasswordOpen) {
      setIsPasswordOpen(false)
      setIsPasswordVisible(false)
      onChange({ password: undefined })
      setErrors((prev) => ({ ...prev, password: undefined }))
    } else {
      setIsPasswordOpen(true)
    }
  }

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}

    if (!normalizeEmail(data.email)) {
      nextErrors.email = 'Введите почту'
    } else if (!isValidEmail(data.email)) {
      nextErrors.email = 'Введите корректный email'
    }

    if (!data.name.trim()) {
      nextErrors.name = 'Введите имя'
    }

    const passwordValue = data.password ?? ''
    if (isPasswordOpen && passwordValue.length > 0 && passwordValue.length < MIN_PASSWORD_LENGTH) {
      nextErrors.password = 'Пароль должен быть не короче 8 символов'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSaving) return

    if (validate()) {
      onSave()
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.fields}>
        <div className={styles.emailBlock}>
          <Input
            label="Почта"
            type="email"
            placeholder="Введите почту"
            value={data.email}
            iconRight={<EditIcon />}
            onChange={(e) => {
              onChange({ email: e.target.value })
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: undefined }))
              }
            }}
            isError={Boolean(errors.email)}
            errorText={errors.email}
          />
          <button
            type="button"
            className={styles.changePasswordButton}
            onClick={handleTogglePassword}
          >
            Изменить пароль
          </button>

          {isPasswordOpen && (
            <Input
              label="Новый пароль"
              type={isPasswordVisible ? 'text' : 'password'}
              placeholder="Введите новый пароль"
              value={data.password ?? ''}
              iconRight={<EyeIcon />}
              onIconRightClick={() => setIsPasswordVisible((prev) => !prev)}
              onChange={(e) => {
                const nextValue = e.target.value
                onChange({ password: nextValue || undefined })
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }))
                }
              }}
              isError={Boolean(errors.password)}
              errorText={errors.password}
            />
          )}
        </div>

        <Input
          label="Имя"
          placeholder="Введите имя"
          value={data.name}
          iconRight={<EditIcon />}
          onChange={(e) => {
            onChange({ name: e.target.value })
            if (errors.name) {
              setErrors((prev) => ({ ...prev, name: undefined }))
            }
          }}
          isError={Boolean(errors.name)}
          errorText={errors.name}
        />

        <div className={styles.row}>
          <div className={styles.fieldGroup}>
            <span className={styles.label}>Дата рождения</span>
            <BirthDatePicker
              value={data.birth_date ?? ''}
              onChange={(val) => onChange({ birth_date: val || null })}
            />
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

        <div className={styles.fieldGroup}>
          <CitySelect
            cities={cities}
            selectedCityId={data.city_id}
            onCityChange={(city_id) => {
              onChange({ city_id })
            }}
          />
        </div>

        <Textarea
          label="О себе"
          placeholder="Расскажите о себе"
          rows={4}
          value={data.about}
          icon={<EditIcon />}
          onChange={(e) => onChange({ about: e.target.value })}
        />
      </div>

      <p role="alert" className={styles.submitError}>
        {error}
      </p>

      <div className={styles.actions}>
        <Button type="submit" variant="primary" isFullWidth disabled={isSaving}>
          Сохранить
        </Button>
      </div>
    </form>
  )
}
