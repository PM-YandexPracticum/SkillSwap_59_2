import React, { useState } from 'react';
import type { City, Gender, ProfileUpdate } from '@/shared/types';
import { Input } from '@/shared/ui/Input';
import { Select } from '@/shared/ui/Select';
import type { SelectOption } from '@/shared/ui/Select/Select';
import { Textarea } from '@/shared/ui/Textarea';
import { Button } from '@/shared/ui/Button';
import { BirthDatePicker } from '@/shared/ui/BirthDatePicker';
import { EditIcon } from '@/shared/ui/icons';

import styles from './PersonalDataForm.module.css';

export type ProfileFormData = Required<ProfileUpdate>; //все поля обязательные

export type PersonalDataFormProps = {
  data: ProfileFormData;
  cities: City[];
  onChange: (patch: ProfileUpdate) => void;
  onSave: () => void;
  isSaving?: boolean;
  error?: string | null;
};

type FormErrors = {
  email?: string;
  name?: string;
};

const GENDER_OPTIONS: SelectOption[] = [
  { value: '', label: 'Не указан' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PersonalDataForm: React.FC<PersonalDataFormProps> = ({
  data,
  cities,
  onChange,
  onSave,
  isSaving = false,
  error = null,
}) => {

  const [errors, setErrors] = useState<FormErrors>({});

  const cityOptions: SelectOption[] = cities.map((city) => ({
    value: String(city.id),
    label: city.name,
  }));

  const handleGenderChange = (value: string) => {
    const gender: Gender =
      value === 'male' || value === 'female' ? value : null;
    onChange({ gender });
  };

  const handleCityChange = (value: string) => {
    const city_id = value ? Number(value) : null;
    onChange({ city_id });
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!data.email.trim()) {
      nextErrors.email = 'Введите почту';
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Введите корректный email';
    }

    if (!data.name.trim()) {
      nextErrors.name = 'Введите имя';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving) return;

    if (validate()) {
      onSave();
    }
  };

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
              onChange({ email: e.target.value });
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            isError={Boolean(errors.email)}
            errorText={errors.email}
          />
          <button
            type="button"
            className={styles.changePasswordButton}
            onClick={() => undefined}
          >
            Изменить пароль
          </button>
        </div>

        <Input
          label="Имя"
          placeholder="Введите имя"
          value={data.name}
          iconRight={<EditIcon />}
          onChange={(e) => {
            onChange({ name: e.target.value });
            if (errors.name) {
              setErrors((prev) => ({ ...prev, name: undefined }));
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
          <span className={styles.label}>Город</span>
          <Select
            options={cityOptions}
            value={data.city_id !== null ? String(data.city_id) : ''}
            onChange={handleCityChange}
            placeholder="Не указан"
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

      {error && <p className={styles.submitError}>{error}</p>}

      <div className={styles.actions}>
        <Button
          type="submit"
          variant="primary"
          isFullWidth
          disabled={isSaving}
        >
          Сохранить
        </Button>
      </div>
    </form>
  );

}