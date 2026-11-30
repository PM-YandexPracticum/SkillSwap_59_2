import type { User } from '@/shared/types'
import styles from './UserCard.module.css'


type UserWithLikes = User & {
  is_liked?: boolean
  likes_count?: number
  avatarUrl?: string | null
  name?: string
  email?: string
}

interface Props {
  user: UserWithLikes
  onLikeToggle: (id: string) => void
  onDetailsClick: (id: string) => void
}

export function UserCard({ user, onLikeToggle, onDetailsClick }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.name || ''} />
          ) : (
            <span>{(user.name || 'U').charAt(0)}</span>
          )}
        </div>
        
        <div className={styles.info}>
          <h3>{user.name || 'Без имени'}</h3>
          <p>{user.email || 'Email скрыт'}</p>
        </div>

        <button 
          type="button" 
          className={styles.likeButton} 
          onClick={() => onLikeToggle(user.id)}
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill={user.is_liked ? "#bf3920" : "none"} 
            stroke={user.is_liked ? "#bf3920" : "currentColor"} 
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span>{user.likes_count || 0}</span>
        </button>
      </div>

      <button 
        className={styles.detailsButton} 
        onClick={() => onDetailsClick(user.id)}
      >
        Подробнее
      </button>
    </article>
  )
}