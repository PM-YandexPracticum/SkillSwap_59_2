import { type ChangeEvent, type FormEvent, useState } from 'react'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import { Textarea } from '@/shared/ui/Textarea'
import { TeachSkillSelect } from '@/features/auth/ui/TeachSkillSelect'
import { SkillImagesPicker } from '@/features/auth/ui/SkillImagesPicker'
import type { Category, Subcategory } from '@/shared/types'
import styles from './RegisterSkillForm.module.css'

export type SkillData = {
  skill_title: string
  teach_subcategory_id: number | null
  skill_description: string
  skill_images: File[]
}

export type RegisterSkillFormProps = {
  data: SkillData
  categories: Category[]
  subcategories: Subcategory[]
  onChange: (patch: Partial<SkillData>) => void
  onBack: () => void
  onNext: () => void
}

type FormErrors = {
  skill_title?: string
  teach_subcategory_id?: string
  skill_description?: string
}

export const RegisterSkillForm = ({
  data,
  categories,
  subcategories,
  onChange,
  onBack,
  onNext,
}: RegisterSkillFormProps) => {
  const [errors, setErrors] = useState<FormErrors>({})

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ skill_title: event.target.value })
    clearError('skill_title')
  }

  const handleDescriptionChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange({ skill_description: event.target.value })
    clearError('skill_description')
  }

  const handleSubcategoryChange = (id: number | null) => {
    onChange({ teach_subcategory_id: id })
    clearError('teach_subcategory_id')
  }

  const handleImagesChange = (files: File[]) => {
    onChange({ skill_images: files })
  }

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}

    if (!data.skill_title.trim()) {
      nextErrors.skill_title = 'Введите название навыка'
    }
    if (data.teach_subcategory_id === null) {
      nextErrors.teach_subcategory_id = 'Выберите подкатегорию'
    }
    if (!data.skill_description.trim()) {
      nextErrors.skill_description = 'Введите описание'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (validate()) {
      onNext()
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <Input
          label="Название навыка"
          placeholder="Введите название вашего навыка"
          value={data.skill_title}
          onChange={handleTitleChange}
        />
        {errors.skill_title && <span className={styles.error}>{errors.skill_title}</span>}
      </div>

      <div className={styles.field}>
        <TeachSkillSelect
          categories={categories}
          subcategories={subcategories}
          selectedSubcategoryId={data.teach_subcategory_id}
          onChange={handleSubcategoryChange}
        />
        {errors.teach_subcategory_id && (
          <span className={styles.error}>{errors.teach_subcategory_id}</span>
        )}
      </div>

      <div className={styles.field}>
        <Textarea
          label="Описание"
          placeholder="Коротко опишите, чему можете научить"
          value={data.skill_description}
          onChange={handleDescriptionChange}
        />
        {errors.skill_description && (
          <span className={styles.error}>{errors.skill_description}</span>
        )}
      </div>

      <div className={styles.field}>
        <SkillImagesPicker files={data.skill_images} onChange={handleImagesChange} />
      </div>

      <div className={styles.actions}>
        <Button variant="secondary" className={styles.actionButton} onClick={onBack}>
          Назад
        </Button>
        <Button variant="primary" type="submit" className={styles.actionButton}>
          Продолжить
        </Button>
      </div>
    </form>
  )
}