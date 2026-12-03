import { useState, useId } from 'react'
import type { UserCard } from '@/shared/types'
import { Button } from '@/shared/ui/Button'
import { ArrowRightIcon } from '@/shared/ui/icons'
import { UsersGrid } from '@/widgets/UsersGrid'
import styles from './UserSection.module.css'

type UserSectionProps = {
  title: string
  users: UserCard[]
  initialCount: number
  maxCount: number
  hideShowAll?: boolean
  onLikeToggle: (id: number) => void
  onDetailsClick: (id: number) => void
}

export const UserSection = ({
  title,
  users,
  initialCount,
  maxCount,
  hideShowAll = false,
  onLikeToggle,
  onDetailsClick,
}: UserSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const gridId = useId()

  const visibleUsers = users.slice(0, isExpanded ? maxCount : initialCount)

  const showShowAllButton = !hideShowAll && users.length > initialCount && !isExpanded

  return (
    <section className={styles.section} aria-labelledby={`${gridId}-title`}>
      <div className={styles.header}>
        <h2 id={`${gridId}-title`} className={styles.title}>
          {title}
        </h2>

        {showShowAllButton && (
          <Button
            variant="text"
            className={styles.showAllButton}
            iconRight={<ArrowRightIcon size={24} />}
            onClick={() => setIsExpanded(true)}
            aria-expanded={isExpanded}
            aria-controls={gridId}
            aria-label={`Показать все: ${title}`}
          >
            Смотреть все
          </Button>
        )}
      </div>

      <div id={gridId} className={styles.gridWrapper} aria-live="polite">
        <UsersGrid
          users={visibleUsers}
          onLikeToggle={onLikeToggle}
          onDetailsClick={onDetailsClick}
        />
      </div>
    </section>
  )
}
