import { useEffect, useMemo, useState, useCallback } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { getCategories, getCities } from '@/api/catalog'
import type { Category, City, UserCard } from '@/shared/types'
import { FiltersPanel } from '@/features/catalog/ui/FiltersPanel/FiltersPanel'
import {
  ActiveFilters,
  type ActiveFilterItem,
} from '@/features/catalog/ui/ActiveFilters/ActiveFilters'
import { UserSection } from '@/features/catalog/ui/UserSection'
import { UsersGrid } from '@/widgets/UsersGrid'
import { useInfiniteUsers } from '@/shared/lib/hooks/useInfiniteUsers'
import { SortIcon } from '@/shared/ui/icons'
import { fetchUsers } from '@/api'
import { setFavorite } from '@/api/social'
import { selectAuthUser, selectIsAuthChecked } from '@/features/auth/model/authSlice'
import { useAppSelector } from '@/store/hooks'
import { ROUTES } from '@/shared/lib/constants'
import { createReturnState } from '@/shared/lib/returnPath'
import { parseCatalogFilters, writeCatalogFilters, type CatalogFilters } from './catalogFilters'
import styles from './CatalogPage.module.css'

export default function CatalogPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') ?? ''
  const {
    mode,
    gender,
    subcategoryIds: selectedSubcategoryIds,
    cityIds: selectedCityIds,
    isNewestFirst,
  } = useMemo(() => parseCatalogFilters(searchParams), [searchParams])

  const currentUser = useAppSelector(selectAuthUser)
  const isAuthChecked = useAppSelector(selectIsAuthChecked)
  const currentUserId = currentUser?.id ?? null

  const [categories, setCategories] = useState<Category[]>([])
  const [cities, setCities] = useState<City[]>([])
  const [users, setUsers] = useState<UserCard[]>([])

  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const [isUsersLoading, setIsUsersLoading] = useState(true)
  const [usersError, setUsersError] = useState<string | null>(null)

  const [pendingLikes, setPendingLikes] = useState<Set<number>>(new Set())
  const [likeError, setLikeError] = useState<string | null>(null)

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
    if (!isAuthChecked) return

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
  }, [isAuthChecked, currentUserId])

  const handleLikeToggle = useCallback(
    async (userId: number) => {
      if (!currentUser) {
        navigate(ROUTES.LOGIN, { state: createReturnState(location) })
        return
      }

      if (pendingLikes.has(userId)) return

      const targetUser = users.find((u) => u.id === userId)
      if (!targetUser) return

      const newLikedValue = !targetUser.is_liked

      setPendingLikes((prev) => new Set(prev).add(userId))
      setLikeError(null)

      try {
        const response = await setFavorite(userId, newLikedValue)

        setUsers((prevUsers) =>
          prevUsers.map((u) =>
            u.id === userId
              ? {
                  ...u,
                  is_liked: response.is_favorite,
                  likes_count: response.likes_count,
                }
              : u,
          ),
        )
      } catch (err) {
        setLikeError(err instanceof Error ? err.message : 'Ошибка при обновлении избранного')
      } finally {
        setPendingLikes((prev) => {
          const next = new Set(prev)
          next.delete(userId)
          return next
        })
      }
    },
    [currentUser, navigate, location, pendingLikes, users],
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

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      const dateA = new Date(a.date_joined).getTime()
      const dateB = new Date(b.date_joined).getTime()

      return isNewestFirst ? dateB - dateA : dateA - dateB
    })
  }, [filteredUsers, isNewestFirst])

  const {
    visibleCount: catalogVisibleCount,
    isLoadingMore: isCatalogLoading,
    observerTargetRef: catalogObserverRef,
  } = useInfiniteUsers({
    totalCount: sortedUsers.length,
    initialCount: 9,
    pageSize: 6,
    resetKey: JSON.stringify([
      searchQuery,
      mode,
      gender,
      selectedCityIds,
      selectedSubcategoryIds,
      isNewestFirst,
    ]),
  })

  const visibleCatalogUsers = sortedUsers.slice(0, catalogVisibleCount)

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

  const {
    visibleCount: recommendedVisibleCount,
    isLoadingMore: isRecommendedLoading,
    observerTargetRef: recommendedObserverRef,
  } = useInfiniteUsers({
    totalCount: recommendedUsers.length,
    initialCount: 6,
    pageSize: 6,
    resetKey: recommendedUsers.length,
  })

  const visibleRecommendedUsers = recommendedUsers.slice(0, recommendedVisibleCount)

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

  const updateFilters = (changes: Partial<CatalogFilters>) => {
    setSearchParams((previous) => writeCatalogFilters(previous, changes), { replace: true })
  }

  const handleRemove = (id: string) => {
    if (id === 'mode') {
      updateFilters({ mode: 'all' })
    } else if (id === 'gender') {
      updateFilters({ gender: 'any' })
    } else if (id.startsWith('subcategory:')) {
      const subcategoryId = Number(id.split(':')[1])
      updateFilters({
        subcategoryIds: selectedSubcategoryIds.filter((item) => item !== subcategoryId),
      })
    } else if (id.startsWith('city:')) {
      const cityId = Number(id.split(':')[1])
      updateFilters({ cityIds: selectedCityIds.filter((item) => item !== cityId) })
    }
  }

  const handleReset = () => {
    updateFilters({ mode: 'all', gender: 'any', subcategoryIds: [], cityIds: [] })
  }

  const onDetailsClick = (id: number) => navigate(`/user/${id}`)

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
          onModeChange={(value) => updateFilters({ mode: value })}
          onGenderChange={(value) => updateFilters({ gender: value })}
          onSubcategoryIdsChange={(ids) => updateFilters({ subcategoryIds: ids })}
          onCityIdsChange={(ids) => updateFilters({ cityIds: ids })}
          onReset={handleReset}
        />
      </aside>

      <div className={styles.content}>
        <ActiveFilters items={items} onRemove={handleRemove} />

        {likeError && (
          <p className={styles.usersError} role="alert" style={{ marginBottom: '16px' }}>
            {likeError}
          </p>
        )}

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
                    <button
                      type="button"
                      className={styles.sortButton}
                      onClick={() => updateFilters({ isNewestFirst: !isNewestFirst })}
                    >
                      <SortIcon size={24} />
                      {isNewestFirst ? 'Сначала новые' : 'Сначала старые'}
                    </button>
                  )}
                </div>

                {filteredUsers.length === 0 ? (
                  <p className={styles.emptyMessage}>Ничего не найдено</p>
                ) : (
                  <>
                    <UsersGrid
                      users={visibleCatalogUsers}
                      onLikeToggle={handleLikeToggle}
                      onDetailsClick={onDetailsClick}
                    />

                    {isCatalogLoading && (
                      <p className={styles.usersStatus} role="status">
                        Загрузка…
                      </p>
                    )}

                    {catalogVisibleCount < sortedUsers.length && (
                      <div
                        ref={catalogObserverRef}
                        className={styles.loadingTrigger}
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </>
            ) : (
              <div className={styles.sectionsContainer}>
                <UserSection
                  title="Популярное"
                  users={popularUsers}
                  initialCount={3}
                  maxCount={9}
                  onLikeToggle={handleLikeToggle}
                  onDetailsClick={onDetailsClick}
                />
                <UserSection
                  title="Новое"
                  users={newUsers}
                  initialCount={3}
                  maxCount={9}
                  onLikeToggle={handleLikeToggle}
                  onDetailsClick={onDetailsClick}
                />
                <section className={styles.recommendedSection}>
                  <h2 className={styles.filterTitle}>Рекомендуем</h2>

                  <UsersGrid
                    users={visibleRecommendedUsers}
                    onLikeToggle={handleLikeToggle}
                    onDetailsClick={onDetailsClick}
                  />

                  {isRecommendedLoading && (
                    <p className={styles.usersStatus} role="status">
                      Загрузка…
                    </p>
                  )}

                  {recommendedVisibleCount < recommendedUsers.length && (
                    <div
                      ref={recommendedObserverRef}
                      className={styles.loadingTrigger}
                      aria-hidden="true"
                    />
                  )}
                </section>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
