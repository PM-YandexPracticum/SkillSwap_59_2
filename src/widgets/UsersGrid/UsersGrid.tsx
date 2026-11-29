import { UserCard } from "@/entities/user/ui/UserCard"
import type { UserCard as UserCardType } from '@/shared/types'
import styles from './UsersGrid.module.css'

interface UsersGridProps {
  users: UserCardType[]
  onLikeToggle: (id: number) => void
  onDetailsClick: (id: number) => void
}

export function UsersGrid({ users, onLikeToggle, onDetailsClick }: UsersGridProps) {
  return (
    <div className={styles.grid}>
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onLikeToggle={onLikeToggle}
          onDetailsClick={onDetailsClick}
        />
      ))}
    </div>
  )
}