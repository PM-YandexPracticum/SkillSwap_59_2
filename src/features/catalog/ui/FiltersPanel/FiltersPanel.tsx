import { useId } from 'react'
import type { Category, City } from '@/shared/types'
import { CitiesFilter } from '@/features/catalog/ui/CitiesFilter'
import { SkillsFilter } from '@/features/catalog/ui/SkillsFilter'
import { Button } from '@/shared/ui/Button'
import { CloseIcon } from '@/shared/ui/icons'
import { Radio } from '@/shared/ui/Radio'
import styles from './FiltersPanel.module.css'

type SearchMode = 'all' | 'learn' | 'teach'
type AuthorGender = 'any' | 'male' | 'female'

type FiltersPanelProps = {
  categories: Category[]
  cities: City[]

  mode: SearchMode
  selectedSubcategoryIds: number[]
  gender: AuthorGender
  selectedCityIds: number[]
  activeFiltersCount: number

  onModeChange: (mode: SearchMode) => void
  onSubcategoryIdsChange: (ids: number[]) => void
  onGenderChange: (gender: AuthorGender) => void
  onCityIdsChange: (ids: number[]) => void
  onReset: () => void
}

const MODE_OPTIONS: { value: SearchMode; label: string }[] = [
  { value: 'all', label: 'Всё' },
  { value: 'learn', label: 'Хочу научиться' },
  { value: 'teach', label: 'Могу научить' },
]

const GENDER_OPTIONS: { value: AuthorGender; label: string }[] = [
  { value: 'any', label: 'Не имеет значения' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
]

export const FiltersPanel = ({
  categories,
  cities,
  mode,
  selectedSubcategoryIds,
  gender,
  selectedCityIds,
  activeFiltersCount,
  onModeChange,
  onSubcategoryIdsChange,
  onGenderChange,
  onCityIdsChange,
  onReset,
}: FiltersPanelProps) => {
  const modeName = useId()
  const genderName = useId()
  const hasActiveFilters = activeFiltersCount > 0

  return (
    <section className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {hasActiveFilters ? `Фильтры (${activeFiltersCount})` : 'Фильтры'}
        </h2>
        {hasActiveFilters && (
          <Button
            variant="text"
            className={styles.resetButton}
            iconRight={<CloseIcon />}
            onClick={onReset}
          >
            Сбросить
          </Button>
        )}
      </div>

      <div className={styles.filters}>
        <fieldset className={styles.group}>
          <legend className="visually-hidden">Режим поиска</legend>
          {MODE_OPTIONS.map((option) => (
            <Radio
              key={option.value}
              name={modeName}
              value={option.value}
              checked={mode === option.value}
              onChange={() => onModeChange(option.value)}
            >
              {option.label}
            </Radio>
          ))}
        </fieldset>

        <SkillsFilter
          categories={categories}
          selectedSubcategoryIds={selectedSubcategoryIds}
          onChange={onSubcategoryIdsChange}
        />

        <fieldset className={styles.group}>
          <legend className={styles.legend}>
            <h3 className={styles.groupTitle}>Пол автора</h3>
          </legend>
          {GENDER_OPTIONS.map((option) => (
            <Radio
              key={option.value}
              name={genderName}
              value={option.value}
              checked={gender === option.value}
              onChange={() => onGenderChange(option.value)}
            >
              {option.label}
            </Radio>
          ))}
        </fieldset>

        <CitiesFilter
          cities={cities}
          selectedCityIds={selectedCityIds}
          onChange={onCityIdsChange}
        />
      </div>
    </section>
  )
}
