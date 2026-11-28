import { useEffect, useState } from 'react'
import { getCategories, getCities } from '@/api/catalog'
import type { Category, City } from '@/shared/types'
import { FiltersPanel } from '@/features/catalog/ui/FiltersPanel/FiltersPanel'
import {
  ActiveFilters,
  type ActiveFilterItem,
} from '@/features/catalog/ui/ActiveFilters/ActiveFilters'
import styles from './CatalogPage.module.css'

type SearchMode = 'all' | 'learn' | 'teach'
type AuthorGender = 'any' | 'male' | 'female'

export default function CatalogPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [cities, setCities] = useState<City[]>([])

  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const [mode, setMode] = useState<SearchMode>('all')
  const [gender, setGender] = useState<AuthorGender>('any')
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState<number[]>([])
  const [selectedCityIds, setSelectedCityIds] = useState<number[]>([])

  useEffect(() => {
    let isCancelled = false

    Promise.all([getCategories(), getCities()])
      .then(([categoriesData, citiesData]) => {
        if (isCancelled) return

        setCategories(categoriesData)
        setCities(citiesData)
      })
      .catch(() => {
        if (isCancelled) return

        setHasError(true)
      })
      .finally(() => {
        if (isCancelled) return

        setIsLoading(false)
      })

    return () => {
      isCancelled = true
    }
  }, [])

  const items: ActiveFilterItem[] = []

  if (mode !== 'all') {
    items.push({
      id: 'mode',
      label: mode === 'learn' ? 'Хочу научиться' : 'Могу научить',
    })
  }

  if (gender !== 'any') {
    items.push({
      id: 'gender',
      label: gender === 'male' ? 'Мужской' : 'Женский',
    })
  }

  categories.forEach((category) => {
    category.subcategories.forEach((subcategory) => {
      if (selectedSubcategoryIds.includes(subcategory.id)) {
        items.push({
          id: `subcategory:${subcategory.id}`,
          label: subcategory.name,
        })
      }
    })
  })

  cities.forEach((city) => {
    if (selectedCityIds.includes(city.id)) {
      items.push({
        id: `city:${city.id}`,
        label: city.name,
      })
    }
  })

  const handleRemove = (id: string) => {
    if (id === 'mode') {
      setMode('all')
    } else if (id === 'gender') {
      setGender('any')
    } else if (id.startsWith('subcategory:')) {
      const subcategoryId = Number(id.split(':')[1])

      setSelectedSubcategoryIds((previous) =>
        previous.filter((item) => item !== subcategoryId),
      )
    } else if (id.startsWith('city:')) {
      const cityId = Number(id.split(':')[1])

      setSelectedCityIds((previous) =>
        previous.filter((item) => item !== cityId),
      )
    }
  }

  const handleReset = () => {
    setMode('all')
    setGender('any')
    setSelectedSubcategoryIds([])
    setSelectedCityIds([])
  }

  if (isLoading) {
    return (
      <main className={styles.catalog}>
        <p role="status">Загрузка фильтров…</p>
      </main>
    )
  }

  if (hasError) {
    return (
      <main className={styles.catalog}>
        <p role="alert">Не удалось загрузить фильтры</p>
      </main>
    )
  }

  return (
    <main className={styles.catalog}>
      <aside className={styles.sidebar}>
        <FiltersPanel
          categories={categories}
          cities={cities}
          mode={mode}
          gender={gender}
          selectedSubcategoryIds={selectedSubcategoryIds}
          selectedCityIds={selectedCityIds}
          activeFiltersCount={items.length}
          onModeChange={setMode}
          onGenderChange={setGender}
          onSubcategoryIdsChange={setSelectedSubcategoryIds}
          onCityIdsChange={setSelectedCityIds}
          onReset={handleReset}
        />
      </aside>

      <div className={styles.content}>
        <ActiveFilters items={items} onRemove={handleRemove} />
      </div>
    </main>
  )
}