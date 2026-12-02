// TODO: реализовать страницу FavoritesPage

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getCategories, getCities } from '@/api/catalog'
import { getFavorites, setFavorite } from '@/api/social'
import type { Category, City, UserCard } from '@/shared/types'
import { FiltersPanel } from '@/features/catalog/ui/FiltersPanel/FiltersPanel'
import {
  ActiveFilters,
  type ActiveFilterItem,
} from '@/features/catalog/ui/ActiveFilters/ActiveFilters'
import { UsersGrid } from '@/widgets/UsersGrid'
import { Button } from '@/shared/ui/Button'
import { ROUTES } from '@/shared/lib/constants'
import styles from './FavoritesPage.module.css'

type SearchMode = 'all' | 'learn' | 'teach'
type AuthorGender = 'any' | 'male' | 'female'

export default function FavoritesPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') ?? ''

  const [categories, setCategories] = useState<Category[]>([])
  const [cities, setCities] = useState<City[]>([])
  const [users, setUsers] = useState<UserCard[]>([])

  const [isFiltersLoading, setIsFiltersLoading] = useState(true)
  const [filtersError, setFiltersError] = useState(false)

  const [isFavoritesLoading, setIsFavoritesLoading] = useState(true)
  const [favoritesError, setFavoritesError] = useState<string | null>(null)

  const [pendingLikes, setPendingLikes] = useState<Set<number>>(new Set())
  const [likeError, setLikeError] = useState<string | null>(null)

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
        setFiltersError(true)
      })
      .finally(() => {
        if (isCancelled) return
        setIsFiltersLoading(false)
      })

    return () => {
      isCancelled = true
    }
  }, [])
  useEffect(() => {
    let isCancelled = false

    setIsFavoritesLoading(true)
    setFavoritesError(null)

    getFavorites()
      .then((favoritesData) => {
        if (isCancelled) return
        setUsers(favoritesData)
      })
      .catch((err: unknown) => {
        if (isCancelled) return
        setFavoritesError(
          err instanceof Error ? err.message : 'Не удалось загрузить избранных пользователей',
        )
      })
      .finally(() => {
        if (isCancelled) return
        setIsFavoritesLoading(false)
      })

    return () => {
      isCancelled = true
    }
  }, [])

  const handleLikeToggle = useCallback(
    async (userId: number) => {
      if (pendingLikes.has(userId)) return

      setPendingLikes((prev) => new Set(prev).add(userId))
      setLikeError(null)

      try {
        await setFavorite(userId, false)
        setUsers((prevUsers) => prevUsers.filter((u) => u.id !== userId))
      } catch (err: unknown) {
        setLikeError(
          err instanceof Error ? err.message : 'Ошибка при удалении пользователя из избранного',
        )
      } finally {
        setPendingLikes((prev) => {
          const next = new Set(prev)
          next.delete(userId)
          return next
        })
      }
    },
    [pendingLikes],
  )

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

  if (isFiltersLoading) {
    return (
      <div className={styles.page}>
        <p role="status">Загрузка фильтров…</p>
      </div>
    )
  }

  if (filtersError) {
    return (
      <div className={styles.page}>
        <p role="alert">Не удалось загрузить фильтры</p>
      </div>
    )
  }

  return (
    <div className={styles.page}>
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

        {likeError && (
          <p className={styles.errorText} role="alert">
            {likeError}
          </p>
        )}

        {isFavoritesLoading && (
          <p className={styles.statusText} role="status">
            Загрузка избранных пользователей…
          </p>
        )}

        {!isFavoritesLoading && favoritesError && (
          <p className={styles.errorText} role="alert">
            {favoritesError}
          </p>
        )}

        {!isFavoritesLoading && !favoritesError && (
          <>
            {users.length === 0 ? (
              <div className={styles.emptyState}>
                <h1 className={styles.title}>Избранное</h1>
                <p className={styles.emptyMessage}>У вас пока нет избранных пользователей</p>
                <Button variant="primary" onClick={() => navigate(ROUTES.HOME ?? '/')}>
                  Вернуться в каталог
                </Button>
              </div>
            ) : (
              <div className={styles.resultsContainer}>
                <h1 className={styles.title}>Избранное: {filteredUsers.length}</h1>

                {filteredUsers.length === 0 ? (
                  <p className={styles.emptyMessage}>Ничего не найдено</p>
                ) : (
                  <UsersGrid
                    users={filteredUsers}
                    onLikeToggle={handleLikeToggle}
                    onDetailsClick={onDetailsClick}
                  />
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
