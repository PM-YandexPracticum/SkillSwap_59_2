import { useEffect, useRef, useState } from 'react'
import { Button } from '@/shared/ui/Button'
import { Tag } from '@/shared/ui/Tag'
import { HeartIcon } from '@/shared/ui/icons'
import type { UserCard as UserCardType } from '@/shared/types'
import styles from './UserCard.module.css'

interface Props {
  user: UserCardType
  onLikeToggle: (id: number) => void
  onDetailsClick: (id: number) => void
}

function getAgeWord(age: number): string {
  const lastTwoDigits = age % 100
  const lastDigit = age % 10

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return 'лет'
  }

  if (lastDigit === 1) {
    return 'год'
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return 'года'
  }

  return 'лет'
}

export function UserCard({ user, onLikeToggle, onDetailsClick }: Props) {
  const visibleSubcategories = user.wanted_subcategories.slice(0, 2)
  const remainingCount = user.wanted_subcategories.length - visibleSubcategories.length

  const tagsRef = useRef<HTMLUListElement>(null)
  const firstTagRef = useRef<HTMLLIElement>(null)
  const counterRef = useRef<HTMLLIElement>(null)

  const [showSecondTag, setShowSecondTag] = useState(true)

  useEffect(() => {
    const tags = tagsRef.current
    const firstTag = firstTagRef.current

    if (!tags || !firstTag) return

    const updateTagsVisibility = () => {
      if (visibleSubcategories.length < 2) {
        setShowSecondTag(true)
        return
      }

      const containerWidth = tags.clientWidth
      const firstWidth = firstTag.getBoundingClientRect().width
      const counterWidth = counterRef.current?.getBoundingClientRect().width ?? 0
      const gap = parseFloat(getComputedStyle(tags).columnGap) || 0

      const minSecondTagWidth = 88
    
    

      const requiredWidth =
        firstWidth + gap + minSecondTagWidth + (remainingCount > 0 ? gap + counterWidth : 0)

      setShowSecondTag(containerWidth >= requiredWidth)
    }

    updateTagsVisibility()

    const observer = new ResizeObserver(updateTagsVisibility)

    observer.observe(tags)
    observer.observe(firstTag)

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [remainingCount, visibleSubcategories.length, user.wanted_subcategories])

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.userInfo}>
          {user.avatar_url ? (
            <img className={styles.avatar} src={user.avatar_url} alt={`Аватар ${user.name}`} />
          ) : (
            <div className={styles.avatarPlaceholder}>{user.name.charAt(0).toUpperCase()}</div>
          )}

          <div className={styles.userDetails}>
            <h3 className={styles.name}>{user.name}</h3>
            <p className={styles.location}>
              {user.city ?? 'Город не указан'}
              {user.age !== null && `, ${user.age} ${getAgeWord(user.age)}`}
            </p>
          </div>
        </div>

        <button
          type="button"
          className={styles.likeButton}
          onClick={() => onLikeToggle(user.id)}
          aria-label={`${user.is_liked ? 'Убрать лайк' : 'Поставить лайк'}. Лайков: ${user.likes_count}`}
        >
          <HeartIcon isActive={user.is_liked} size="20" />
          <span className={styles.likeCount}>{user.likes_count}</span>
        </button>
      </div>

      <div className={styles.skills}>
        <section className={styles.skillSection}>
          <h4 className={styles.label}>Может научить:</h4>
          <ul className={styles.tags} aria-label="Может научить">
            <li>
              <Tag color={user.skill_offer.color}>{user.skill_offer.title}</Tag>
            </li>
          </ul>
        </section>

        <section className={styles.skillSection}>
          <h4 className={styles.label}>Хочет научиться:</h4>
          <ul ref={tagsRef} className={styles.tags} aria-label="Хочет научиться">
            {visibleSubcategories[0] && (
              <li ref={firstTagRef}>
                <Tag color={visibleSubcategories[0].color}>{visibleSubcategories[0].name}</Tag>
              </li>
            )}

            {visibleSubcategories[1] && (
              <li className={showSecondTag ? styles.secondTag : styles.secondTagHidden}>
                <Tag color={visibleSubcategories[1].color}>
                  <span className={styles.tagText}>{visibleSubcategories[1].name}</span>
                </Tag>
              </li>
            )}

            {visibleSubcategories.length > 1 && (
              <li
                ref={counterRef}
                className={
                  remainingCount === 0 && showSecondTag
                    ? `${styles.more} ${styles.counterHidden}`
                    : styles.more
                }
              >
                <Tag>+{remainingCount + (showSecondTag ? 0 : 1)}</Tag>
              </li>
            )}
          </ul>
        </section>
      </div>

      <Button variant="primary" onClick={() => onDetailsClick(user.id)} isFullWidth>
        Подробнее
      </Button>
    </article>
  )
}
