import { useEffect, useState, type ReactNode } from 'react'
import { getCategories } from '@/api/catalog'
import type { Category } from '@/shared/types'
import {
  BriefcaseIcon,
  GlobeIcon,
  HouseIcon,
  PaletteIcon,
  BookIcon,
  LeafIcon,
} from '@/shared/assets/category-icons'
import styles from './CategoryDirectory.module.css'

const iconMap: Record<string, ReactNode> = {
  'Бизнес и карьера': <BriefcaseIcon />,
  'Творчество и искусство': <PaletteIcon />,
  'Иностранные языки': <GlobeIcon />,
  'Образование и развитие': <BookIcon />,
  'Дом и уют': <HouseIcon />,
  'Здоровье и лайфстайл': <LeafIcon />,
}

const CategoryGroup = ({ category }: { category: Category }) => (
  <div className={styles.group}>
    <div className={styles.header}>
      <span className={styles.iconWrapper} style={{ backgroundColor: category.color }}>
        {iconMap[category.name] ?? null}
      </span>
      <h3 className={styles.title}>{category.name}</h3>
    </div>
    <ul className={styles.list}>
      {category.subcategories.map((sub) => (
        <li key={sub.id} className={styles.item}>
          {sub.name}
        </li>
      ))}
    </ul>
  </div>
)

export function CategoryDirectory() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true
    getCategories()
      .then((data) => {
        if (isMounted) {
          setCategories(data)
          setIsLoading(false)
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Ошибка загрузки')
          setIsLoading(false)
        }
      })
    return () => {
      isMounted = false
    }
  }, [])

  if (isLoading) {
    return <p className={styles.state}>Загрузка категорий…</p>
  }

  if (error) {
    return <p className={styles.stateError}>{error}</p>
  }

  const half = Math.ceil(categories.length / 2)
  const leftColumn = categories.slice(0, half)
  const rightColumn = categories.slice(half)

  return (
    <div className={styles.grid}>
      <div className={styles.column}>
        {leftColumn.map((category) => (
          <CategoryGroup key={category.id} category={category} />
        ))}
      </div>
      <div className={styles.column}>
        {rightColumn.map((category) => (
          <CategoryGroup key={category.id} category={category} />
        ))}
      </div>
    </div>
  )
}
