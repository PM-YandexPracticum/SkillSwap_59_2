
import { useId, useState } from 'react'
import { Checkbox } from '@/shared/ui/Checkbox'
import { ArrowDownIcon } from '@/shared/ui/icons'
import type { Category } from '@/shared/types'
import styles from './SkillsFilter.module.css'

export type SkillsFilterProps = {
  categories: Category[]
  selectedSubcategoryIds: number[]
  onChange: (ids: number[]) => void
}

export const SkillsFilter = ({
  categories,
  selectedSubcategoryIds,
  onChange,
}: SkillsFilterProps) => {
  const listId = useId()
  const categoriesListId = `${listId}-categories`

  const [expandedCategories, setExpandedCategories] = useState<number[]>([])
  const [showAllCategories, setShowAllCategories] = useState(false)

  const toggleCategoryExpand = (categoryId: number) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  const handleCategoryToggle = (category: Category, isChecked: boolean) => {
    const categorySubIds = category.subcategories.map((sub) => sub.id)

    const newIds = isChecked
      ? Array.from(new Set([...selectedSubcategoryIds, ...categorySubIds]))
      : selectedSubcategoryIds.filter((id) => !categorySubIds.includes(id))

    onChange(newIds)
  }

  const handleSubcategoryToggle = (subId: number, isChecked: boolean) => {
    const newIds = isChecked
      ? Array.from(new Set([...selectedSubcategoryIds, subId]))
      : selectedSubcategoryIds.filter((id) => id !== subId)

    onChange(newIds)
  }

  const visibleCategories = showAllCategories ? categories : categories.slice(0, 4)

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Навыки</h3>

      <div id={categoriesListId} className={styles.list}>
        {visibleCategories.map((category) => {
          const subIds = category.subcategories.map((s) => s.id)
          const selectedInCategory = subIds.filter((id) => selectedSubcategoryIds.includes(id))

          const isChecked = subIds.length > 0 && selectedInCategory.length === subIds.length
          const isIndeterminate =
            selectedInCategory.length > 0 && selectedInCategory.length < subIds.length

          const isExpanded = expandedCategories.includes(category.id)
          const subcategoriesListId = `${listId}-category-${category.id}`

          return (
            <div key={category.id} className={styles.categoryBlock}>
              <div className={styles.categoryHeader}>
                <Checkbox
                  checked={isChecked}
                  indeterminate={isIndeterminate}
                  onChange={(checked) => handleCategoryToggle(category, checked)}
                  aria-label={`Выбрать все: ${category.name}`}
                />

                <button
                  type="button"
                  className={`${styles.expandButton} ${isExpanded ? styles.expanded : ''}`}
                  onClick={() => toggleCategoryExpand(category.id)}
                  aria-expanded={isExpanded}
                  aria-controls={subcategoriesListId}
                >
                  {category.name}
                  <span className={styles.expandIcon} aria-hidden="true">
                    <ArrowDownIcon size={16} />
                  </span>
                </button>
              </div>

              {isExpanded && (
                <div id={subcategoriesListId} className={styles.subcategoriesList}>
                  {category.subcategories.map((sub) => (
                    <Checkbox
                      key={sub.id}
                      checked={selectedSubcategoryIds.includes(sub.id)}
                      onChange={(checked) => handleSubcategoryToggle(sub.id, checked)}
                    >
                      {sub.name}
                    </Checkbox>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {categories.length > 4 && (
        <button
          type="button"
          className={styles.showAllButton}
          onClick={() => setShowAllCategories((prev) => !prev)}
          aria-expanded={showAllCategories}
          aria-controls={categoriesListId}
        >
          {showAllCategories ? 'Свернуть' : 'Все категории'}
          <span className={`${styles.showAllIcon} ${showAllCategories ? styles.expanded : ''}`}>
            <ArrowDownIcon size={16} />
          </span>
        </button>
      )}
    </div>
  )
}
