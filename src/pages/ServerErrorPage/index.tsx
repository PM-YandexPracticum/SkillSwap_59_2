import { Button } from '@/shared/ui/Button'
import styles from './ServerErrorPage.module.css'

export default function ServerErrorPage() {
  return (
    <main className={styles.container}>
      <div className={styles.illustration}>
        <img src={new URL('./Error500.svg', import.meta.url).href} alt="Ошибка сервера" />
      </div>

      <h1 className={styles.title}>На сервере произошла ошибка</h1>

      <p className={styles.subtitle}>Попробуйте позже или вернитесь на главную страницу</p>

      <div className={styles.actions}>
        <div className={styles.buttonWrapper}>
          <Button variant="secondary">Сообщить об ошибке</Button>
        </div>

        <div className={styles.buttonWrapper}>
          <Button variant="primary">На главную</Button>
        </div>
      </div>
    </main>
  )
}
