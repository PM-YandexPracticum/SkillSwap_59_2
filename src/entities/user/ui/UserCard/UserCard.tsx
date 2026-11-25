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

export function UserCard({ user, onLikeToggle, onDetailsClick }: Props) {
  const visibleSubcategories = user.wanted_subcategories.slice(0, 2)
  const remainingCount = user.wanted_subcategories.length - visibleSubcategories.length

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
              {user.age !== null && `, ${user.age} лет`}
            </p>
          </div>
        </div>

        <button
          type="button"
          className={styles.likeButton}
          onClick={() => onLikeToggle(user.id)}
          aria-label={user.is_liked ? 'Убрать лайк' : 'Поставить лайк'}
        >
          <HeartIcon isActive={user.is_liked} size="20" />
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
          <ul className={styles.tags} aria-label="Хочет научиться">
            {visibleSubcategories.map((subcategory) => (
              <li key={subcategory.id}>
                <Tag color={subcategory.color}>{subcategory.name}</Tag>
              </li>
            ))}

            {remainingCount > 0 && (
              <li className={styles.more}>
                <Tag>+{remainingCount}</Tag>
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
