import { useEffect, useId, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import { fetchUsers, setFavorite } from '@/api'
import { selectAuthUser } from '@/features/auth/model/authSlice'
import { UserCard } from '@/entities/user/ui/UserCard'
import { ROUTES } from '@/shared/lib/constants'
import { createReturnState } from '@/shared/lib/returnPath'
import type { UserCard as UserCardType } from '@/shared/types'
import { GalleryArrowLeftIcon, GalleryArrowRightIcon } from '@/shared/ui/icons'
import { useAppSelector } from '@/store/hooks'
import styles from './SimilarOffers.module.css'

const VISIBLE_COUNT = 4

export type SimilarOffersProps = {
  userId: number
  categoryId: number
}

export const SimilarOffers = ({ userId, categoryId }: SimilarOffersProps) => {
  const navigate = useNavigate()
  const location = useLocation()
  const currentUser = useAppSelector(selectAuthUser)
  const titleId = useId()
  const prevButtonRef = useRef<HTMLButtonElement>(null)
  const nextButtonRef = useRef<HTMLButtonElement>(null)
  const pendingLikesRef = useRef(new Set<number>())

  const [users, setUsers] = useState<UserCardType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [startIndex, setStartIndex] = useState(0)

  useEffect(() => {
    let isActual = true

    fetchUsers()
      .then((result) => {
        if (isActual) setUsers(result)
      })
      .catch(() => {
        if (isActual) setError('Не удалось загрузить похожие предложения')
      })
      .finally(() => {
        if (isActual) setIsLoading(false)
      })

    return () => {
      isActual = false
    }
  }, [])

  const similarUsers = users.filter(
    (user) => user.id !== userId && user.skill_offer.category_id === categoryId,
  )
  const visibleUsers = similarUsers.slice(startIndex, startIndex + VISIBLE_COUNT)
  const lastStartIndex = Math.max(similarUsers.length - VISIBLE_COUNT, 0)

  let statusMessage = ''
  if (isLoading) {
    statusMessage = 'Загрузка похожих предложений…'
  } else if (!error && similarUsers.length === 0) {
    statusMessage = 'Похожих предложений пока нет'
  }

  const handleMove = (event: MouseEvent<HTMLButtonElement>, step: number) => {
    const isKeyboardClick = event.detail === 0
    const nextIndex = startIndex + step

    flushSync(() => setStartIndex(nextIndex))

    if (!isKeyboardClick) return

    if (nextIndex === 0) {
      nextButtonRef.current?.focus()
    } else if (nextIndex === lastStartIndex) {
      prevButtonRef.current?.focus()
    }
  }

  const handleDetailsClick = (id: number) => {
    navigate(`/user/${id}`)
    window.scrollTo(0, 0)
  }

  const handleLikeToggle = async (id: number) => {
    if (!currentUser) {
      navigate(ROUTES.LOGIN, { state: createReturnState(location) })
      return
    }

    const targetUser = users.find((user) => user.id === id)

    if (!targetUser || pendingLikesRef.current.has(id)) return

    pendingLikesRef.current.add(id)
    setError(null)

    try {
      const response = await setFavorite(id, !targetUser.is_liked)

      setUsers((prev) =>
        prev.map((user) =>
          user.id === id
            ? { ...user, is_liked: response.is_favorite, likes_count: response.likes_count }
            : user,
        ),
      )
    } catch {
      setError('Не удалось изменить избранное. Попробуйте позже.')
    } finally {
      pendingLikesRef.current.delete(id)
    }
  }

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        Похожие предложения
      </h2>

      <p role="status" className={styles.message}>
        {statusMessage}
      </p>
      <p role="alert" className={`${styles.message} ${styles.error}`}>
        {error}
      </p>

      {visibleUsers.length > 0 && (
        <div className={styles.slider}>
          {startIndex > 0 && (
            <button
              ref={prevButtonRef}
              type="button"
              className={`${styles.arrow} ${styles.arrowPrev}`}
              aria-label="Предыдущее предложение"
              onClick={(event) => handleMove(event, -1)}
            >
              <GalleryArrowLeftIcon size={16} aria-hidden="true" />
            </button>
          )}

          <ul className={styles.list}>
            {visibleUsers.map((user) => (
              <li key={user.id} className={styles.item}>
                <UserCard
                  user={user}
                  onLikeToggle={handleLikeToggle}
                  onDetailsClick={handleDetailsClick}
                />
              </li>
            ))}
          </ul>

          {startIndex < lastStartIndex && (
            <button
              ref={nextButtonRef}
              type="button"
              className={`${styles.arrow} ${styles.arrowNext}`}
              aria-label="Следующее предложение"
              onClick={(event) => handleMove(event, 1)}
            >
              <GalleryArrowRightIcon size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </section>
  )
}
