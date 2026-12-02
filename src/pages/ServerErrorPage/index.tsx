import { Link } from 'react-router-dom'
import { Button } from '@/shared/ui/Button'
import buttonStyles from '@/shared/ui/Button/Button.module.css'
import styles from './ServerErrorPage.module.css'

export default function ServerErrorPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <svg
          className={styles.illustration}
          width={460}
          height={304}
          viewBox="0 0 460 304"
          role="img"
          aria-label="Ошибка сервера"
        >
          <use href={`${new URL('./Error500.svg', import.meta.url).href}#illustration`} />
        </svg>

        <div className={styles.mainContent}>
          <div className={styles.textContainer}>
            <h1 className={styles.title}>На сервере произошла ошибка</h1>
            <p className={styles.subtitle}>
              Попробуйте позже или вернитесь на главную страницу
            </p>
          </div>

          <div className={styles.actions}>
            <Button variant="secondary">Сообщить об ошибке</Button>

            <Link
              to="/"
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
