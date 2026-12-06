import { Link } from 'react-router-dom'
import { Button } from '@/shared/ui/Button'
import buttonStyles from '@/shared/ui/Button/Button.module.css'
import { ROUTES } from '@/shared/lib/constants'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <div className={styles.notFoundPage}>
      <div className={styles.content}>
        <svg
          className={styles.illustration}
          width={460}
          height={304}
          viewBox="0 0 460 304"
          role="img"
          aria-label="Страница не найдена"
        >
          <use href={`${new URL('./Error404.svg', import.meta.url).href}#illustration`} />
        </svg>

        <div className={styles.mainContent}>
          <div className={styles.textContainer}>
            <h1>Страница не найдена</h1>
            <p>
              К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте
              позже
            </p>
          </div>

          <div className={styles.buttonContainer}>
            <Button type="button" variant="secondary">
              Сообщить об ошибке
            </Button>

            <Link
              to={ROUTES.HOME}
              className={`${buttonStyles.button} ${buttonStyles.primary} ${styles.homeLink}`}
            >
              На главную
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
