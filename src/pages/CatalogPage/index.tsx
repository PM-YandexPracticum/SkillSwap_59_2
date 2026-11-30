import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getCategories, getCities } from '@/api/catalog'
import type { Category, City, UserCard } from '@/shared/types'
import { FiltersPanel } from '@/features/catalog/ui/FiltersPanel/FiltersPanel'
import {
  ActiveFilters,
  type ActiveFilterItem,
} from '@/features/catalog/ui/ActiveFilters/ActiveFilters'
import { UserSection } from '@/features/catalog/ui/UserSection'
import { UsersGrid } from '@/widgets/UsersGrid'
import { SortIcon } from '@/shared/ui/icons'
import { fetchUsers } from '@/api'
import styles from './CatalogPage.module.css'

type SearchMode = 'all' | 'learn' | 'teach'
type AuthorGender = 'any' | 'male' | 'female'

export default function CatalogPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') ?? ''

  const [categories, setCategories] = useState<Category[]>([])
  const [cities, setCities] = useState<City[]>([])
  const [users, setUsers] = useState<UserCard[]>([])

  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const [isUsersLoading, setIsUsersLoading] = useState(true)
  const [usersError, setUsersError] = useState<string | null>(null)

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

  useEffect(() => {
    let isCancelled = false

    setIsUsersLoading(true)
    setUsersError(null)

    fetchUsers()
      .then((usersData) => {
        if (isCancelled) return

        setUsers(usersData)
      })
      .catch(() => {
        if (isCancelled) return

        setUsersError('Не удалось загрузить предложения')
      })
      .finally(() => {
        if (isCancelled) return

        setIsUsersLoading(false)
      })

    return () => {
      isCancelled = true
    }
  }, [])

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      if (searchQuery) {
        const query = searchQuery.trim().toLowerCase()
        if (!user.skill_offer.title.toLowerCase().includes(query)) return false
      }

      if (gender !== 'any') {
        if (user.gender !== gender) return false
      }

      if (selectedCityIds.length > 0) {
        if (user.city_id === null || !selectedCityIds.includes(user.city_id)) return false
      }

      if (selectedSubcategoryIds.length > 0) {
        const isInWanted = user.wanted_subcategories.some((sub) =>
          selectedSubcategoryIds.includes(sub.id),
        )
        const isInSkillOffer = selectedSubcategoryIds.includes(user.skill_offer.subcategory_id)

        if (mode === 'learn' && !isInWanted) return false
        if (mode === 'teach' && !isInSkillOffer) return false
        if (mode === 'all' && !isInWanted && !isInSkillOffer) return false
      }

      return true
    })
  }, [users, searchQuery, gender, selectedCityIds, selectedSubcategoryIds, mode])

  const popularUsers = useMemo(() => {
    return [...users].sort((a, b) => b.likes_count - a.likes_count)
  }, [users])

  const newUsers = useMemo(() => {
    return [...users].sort(
      (a, b) => new Date(b.date_joined).getTime() - new Date(a.date_joined).getTime(),
    )
  }, [users])

  const recommendedUsers = useMemo(() => {
    return [...users]
  }, [users])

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

      setSelectedSubcategoryIds((previous) => previous.filter((item) => item !== subcategoryId))
    } else if (id.startsWith('city:')) {
      const cityId = Number(id.split(':')[1])

      setSelectedCityIds((previous) => previous.filter((item) => item !== cityId))
    }
  }

  const handleReset = () => {
    setMode('all')
    setGender('any')
    setSelectedSubcategoryIds([])
    setSelectedCityIds([])
  }

  const onDetailsClick = (id: number) => navigate(`/user/${id}`)
  const onLikeToggle = (id: number) => void id

  const hasActiveFilters = items.length > 0
  const hasActiveSearch = searchQuery.trim().length > 0
  const isFiltering = hasActiveFilters || hasActiveSearch

  if (isLoading) {
    return (
      <div className={styles.catalog}>
        <p role="status">Загрузка фильтров…</p>
      </div>
    )
  }

  if (hasError) {
    return (
      <div className={styles.catalog}>
        <p role="alert">Не удалось загрузить фильтры</p>
      </div>
    )
  }

  return (
    <div className={styles.catalog}>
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

        {isUsersLoading && (
          <p className={styles.usersStatus} role="status">
            Загрузка предложений…
          </p>
        )}

        {!isUsersLoading && usersError && (
          <p className={styles.usersError} role="alert">
            {usersError}
          </p>
        )}

        {!isUsersLoading && !usersError && (
          <div className={styles.resultsContainer}>
            {isFiltering ? (
              <>
                <div className={styles.filterHeader}>
                  <h2 className={styles.filterTitle}>
                    Подходящие предложения: {filteredUsers.length}
                  </h2>

                  {filteredUsers.length > 0 && (
                    <button type="button" className={styles.sortButton}>
                      <SortIcon size={24} />
                      Сначала новые
                    </button>
                  )}
                </div>

                {filteredUsers.length === 0 ? (
                  <p className={styles.emptyMessage}>Ничего не найдено</p>
                ) : (
                  <UsersGrid
                    users={filteredUsers}
                    onLikeToggle={onLikeToggle}
                    onDetailsClick={onDetailsClick}
                  />
                )}
              </>
            ) : (
              <div className={styles.sectionsContainer}>
                <UserSection
                  title="Популярное"
                  users={popularUsers}
                  initialCount={3}
                  maxCount={9}
                  onLikeToggle={onLikeToggle}
                  onDetailsClick={onDetailsClick}
                />
                <UserSection
                  title="Новое"
                  users={newUsers}
                  initialCount={3}
                  maxCount={9}
                  onLikeToggle={onLikeToggle}
                  onDetailsClick={onDetailsClick}
                />
                <UserSection
                  title="Рекомендуем"
                  users={recommendedUsers}
                  initialCount={6}
                  maxCount={12}
                  hideShowAll={true}
                  onLikeToggle={onLikeToggle}
                  onDetailsClick={onDetailsClick}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
