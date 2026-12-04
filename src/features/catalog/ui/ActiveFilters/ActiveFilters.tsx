import { CloseIcon } from '@/shared/ui/icons'
import styles from './ActiveFilters.module.css'
import React from 'react'

export type ActiveFilterItem = {
  id: string
  label: string
}

type ActiveFiltersProps = {
  items: ActiveFilterItem[]
  onRemove: (id: string) => void
}

export const ActiveFilters = ({
  items,
  onRemove,
}: ActiveFiltersProps): React.JSX.Element | null => {
  if (items.length === 0) {
    return null
  }

  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            className={styles.chip}
            onClick={() => onRemove(item.id)}
            aria-label={`Удалить фильтр ${item.label}`}
          >
            <span>{item.label}</span>
            <span className={styles.icon} aria-hidden="true">
              <CloseIcon />
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ActiveFilters
