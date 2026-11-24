import { Link } from 'react-router-dom'
import { Button } from '@/shared/ui/Button'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <main>
      <div className={styles.notFoundPage}>
        <div className={styles.content}>
          <img src={new URL('./Error404.svg', import.meta.url).href} alt="Страница не найдена" />

          <div className={styles.mainContent}>
            <div className={styles.textContainer}>
              <h1>Страница не найдена</h1>
              <p>
                К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте
                позже
              </p>
            </div>

            <div className={styles.buttonContainer}>
              <Button className={styles.button} type="button" variant="secondary">
                Сообщить об ошибке
              </Button>

              <Button className={styles.button} type="button">
                <Link to="/">На главную</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
