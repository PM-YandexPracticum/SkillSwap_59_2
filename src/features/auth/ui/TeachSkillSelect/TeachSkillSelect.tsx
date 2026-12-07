import { useState, useEffect, useId } from 'react'
import { Select } from '@/shared/ui/Select'
import type { Category, Subcategory } from '@/shared/types'
import styles from './TeachSkillSelect.module.css'

export type TeachSkillSelectProps = {
  categories: Category[]
  subcategories: Subcategory[]
  selectedSubcategoryId: number | null
  onChange: (id: number | null) => void
  subcategoryErrorText?: string
}

export const TeachSkillSelect = ({
  categories,
  subcategories,
  selectedSubcategoryId,
  onChange,
  subcategoryErrorText,
}: TeachSkillSelectProps) => {
  const [categoryId, setCategoryId] = useState<number | null>(null)
  const id = useId()
  const categoryLabelId = `${id}-category`
  const subcategoryLabelId = `${id}-subcategory`
  const subcategoryErrorId = `${id}-subcategory-error`

  useEffect(() => {
    if (selectedSubcategoryId === null) return

    const sub = subcategories.find((s) => s.id === selectedSubcategoryId)
    if (sub) {
      setCategoryId(sub.category_id)
    }
  }, [selectedSubcategoryId, subcategories])

  const handleCategoryChange = (value: string) => {
    const newCategoryId = Number(value)
    setCategoryId(newCategoryId)

    if (selectedSubcategoryId === null) return

    const currentSub = subcategories.find((s) => s.id === selectedSubcategoryId)
    if (currentSub && currentSub.category_id !== newCategoryId) {
      onChange(null)
    }
  }

  const handleSubcategoryChange = (value: string) => {
    const newSubId = Number(value)
    onChange(newSubId)

    const sub = subcategories.find((s) => s.id === newSubId)
    if (sub) {
      setCategoryId(sub.category_id)
    }
  }

  const availableSubcategories =
    categoryId !== null
      ? subcategories.filter((sub) => sub.category_id === categoryId)
      : subcategories

  return (
    <>
      <div className={styles.field}>
        <label id={categoryLabelId} className={styles.label}>
          Категория навыка
        </label>
        <Select
          labelId={categoryLabelId}
          options={categories.map((cat) => ({ value: String(cat.id), label: cat.name }))}
          value={categoryId !== null ? String(categoryId) : ''}
          onChange={handleCategoryChange}
          placeholder="Выберите категорию"
          style={{ width: '100%', display: 'block' }}
        />
      </div>

      <div className={styles.field}>
        <label id={subcategoryLabelId} className={styles.label}>
          Подкатегория навыка
        </label>
        <div className={styles.control}>
          <Select
            labelId={subcategoryLabelId}
            options={availableSubcategories.map((sub) => ({
              value: String(sub.id),
              label: sub.name,
            }))}
            value={selectedSubcategoryId !== null ? String(selectedSubcategoryId) : ''}
            onChange={handleSubcategoryChange}
            placeholder="Выберите подкатегорию"
            style={{ width: '100%', display: 'block' }}
            disabled={availableSubcategories.length === 0}
            isError={Boolean(subcategoryErrorText)}
            aria-describedby={subcategoryErrorText ? subcategoryErrorId : undefined}
          />
          {subcategoryErrorText && (
            <p id={subcategoryErrorId} className={styles.errorText}>
              {subcategoryErrorText}
            </p>
          )}
        </div>
      </div>
    </>
  )
}
