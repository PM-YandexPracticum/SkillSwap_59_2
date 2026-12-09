import { useState, useRef, useEffect } from 'react'
import type { Category, Subcategory } from '@/shared/types'
import { ArrowDownIcon } from '@/shared/ui/icons'
import styles from './WantedSkillsSelect.module.css'
import { Button } from '@/shared/ui/Button/Button'
import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'
import { Tag } from '@/shared/ui/Tag/Tag'

type WantedSkillsSelectProps = {
  categories: Category[]
  subcategories: Subcategory[]
  selectedSubcategoryIds: number[]
  onChange: (ids: number[]) => void
  isError?: boolean
  'aria-describedby'?: string
}

export const WantedSkillsSelect = ({
  categories,
  subcategories,
  selectedSubcategoryIds,
  onChange,
  isError = false,
  'aria-describedby': ariaDescribedBy,
}: WantedSkillsSelectProps) => {
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>(() => {
    const categoryIds = subcategories
      .filter((subcategory) => selectedSubcategoryIds.includes(subcategory.id))
      .map((subcategory) => subcategory.category_id)

    return [...new Set(categoryIds)]
  })

  const [openDropdown, setOpenDropdown] = useState<'category' | 'subcategory' | null>(null)

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (openDropdown === null) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpenDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [openDropdown])

  useEffect(() => {
    const categoryIds = subcategories
      .filter((subcategory) => selectedSubcategoryIds.includes(subcategory.id))
      .map((subcategory) => subcategory.category_id)

    setSelectedCategoryIds((prev) => {
      const updatedIds = [...new Set([...prev, ...categoryIds])]

      return updatedIds.length === prev.length ? prev : updatedIds
    })
  }, [subcategories, selectedSubcategoryIds])

  const selectedCategories = categories.filter((category) =>
    selectedCategoryIds.includes(category.id),
  )

  const selectedSubcategories = subcategories.filter((subcategory) =>
    selectedSubcategoryIds.includes(subcategory.id),
  )

  const visibleSubcategories =
    selectedCategoryIds.length === 0
      ? subcategories
      : subcategories.filter((subcategory) => selectedCategoryIds.includes(subcategory.category_id))

  const handleCategoryChange = (categoryId: number, checked: boolean) => {
    if (checked) {
      setSelectedCategoryIds((prev) => (prev.includes(categoryId) ? prev : [...prev, categoryId]))
    } else {
      setSelectedCategoryIds((prev) => prev.filter((id) => id !== categoryId))

      const updatedIds = selectedSubcategories
        .filter((subcategory) => subcategory.category_id !== categoryId)
        .map((subcategory) => subcategory.id)

      onChange(updatedIds)
    }
  }

  const handleSubcategoryRemove = (subcategoryId: number) => {
    onChange(selectedSubcategoryIds.filter((id) => id !== subcategoryId))
  }

  const handleSubcategoryChange = (subcategory: Subcategory, checked: boolean) => {
    if (checked) {
      if (!selectedSubcategoryIds.includes(subcategory.id)) {
        onChange([...selectedSubcategoryIds, subcategory.id])
      }

      setSelectedCategoryIds((prev) =>
        prev.includes(subcategory.category_id) ? prev : [...prev, subcategory.category_id],
      )
    } else {
      handleSubcategoryRemove(subcategory.id)
    }
  }

  const handleDropdownToggle = (dropdown: 'category' | 'subcategory') => {
    setOpenDropdown((prev) => (prev === dropdown ? null : dropdown))
  }

  const getSelectedLabel = (items: Category[] | Subcategory[], placeholder: string) => {
    if (items.length === 0) {
      return placeholder
    }

    if (items.length === 1) {
      return items[0].name
    }

    return `Выбрано: ${items.length}`
  }

  const categoryLabel = getSelectedLabel(selectedCategories, 'Выберите категорию')

  const subcategoryLabel = getSelectedLabel(selectedSubcategories, 'Выберите подкатегорию')

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.field}>
        <span className={styles.label}>Категория навыка, которому хотите научиться</span>

        <Button
          variant="tertiary"
          isFullWidth
          className={styles.trigger}
          onClick={() => handleDropdownToggle('category')}
          aria-expanded={openDropdown === 'category'}
          iconRight={<ArrowDownIcon className={styles.arrow} />}
        >
          <span
            className={`${styles.value} ${
              selectedCategories.length === 0 ? styles.placeholder : ''
            }`}
          >
            {categoryLabel}
          </span>
        </Button>

        {openDropdown === 'category' && (
          <div className={styles.dropdown}>
            {categories.map((category) => (
              <Checkbox
                key={category.id}
                className={styles.checkbox}
                checked={selectedCategoryIds.includes(category.id)}
                onChange={(checked) => handleCategoryChange(category.id, checked)}
              >
                {category.name}
              </Checkbox>
            ))}
          </div>
        )}
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Подкатегория навыка, которому хотите научиться</span>

        <Button
          variant="tertiary"
          isFullWidth
          className={styles.trigger}
          onClick={() => handleDropdownToggle('subcategory')}
          aria-expanded={openDropdown === 'subcategory'}
          aria-invalid={isError || undefined}
          aria-describedby={ariaDescribedBy}
          iconRight={<ArrowDownIcon className={styles.arrow} />}
        >
          <span
            className={`${styles.value} ${
              selectedSubcategories.length === 0 ? styles.placeholder : ''
            }`}
          >
            {subcategoryLabel}
          </span>
        </Button>

        {openDropdown === 'subcategory' && (
          <div className={styles.dropdown}>
            {visibleSubcategories.map((subcategory) => (
              <Checkbox
                key={subcategory.id}
                className={styles.checkbox}
                checked={selectedSubcategoryIds.includes(subcategory.id)}
                onChange={(checked) => handleSubcategoryChange(subcategory, checked)}
              >
                {subcategory.name}
              </Checkbox>
            ))}
          </div>
        )}
      </div>

      {selectedSubcategories.length > 0 && (
        <div className={styles.tags}>
          {selectedSubcategories.map((subcategory) => (
            <Tag
              key={subcategory.id}
              color={subcategory.color}
              isClosable
              onClose={() => handleSubcategoryRemove(subcategory.id)}
            >
              {subcategory.name}
            </Tag>
          ))}
        </div>
      )}
    </div>
  )
}
