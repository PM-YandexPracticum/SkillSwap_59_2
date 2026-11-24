import styles from './CategoriesPage.module.css'
import { CategoryDirectory } from '@/widgets/CategoryDirectory'

export const CategoriesPage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <CategoryDirectory />
      </div>
    </div>
  )
}

export default CategoriesPage