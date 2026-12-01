import { Link } from 'react-router-dom'
import { SkillSwapWordmark } from '@/shared/ui/icons'
import styles from './Footer.module.css'

export interface FooterProps {
  className?: string
}
export const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <footer className={[styles.footer, className].filter(Boolean).join(' ')}>
      <div className={styles.container}>
        <div className={styles.logoContainer}>
          <Link to="/" className={styles.logoIcon} aria-label="SkillSwap — на главную">
            <SkillSwapWordmark aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.gridContainer}>
          <ul className={styles.linksGrid}>
            <li>
              <Link to="/about" className={styles.link}>
                О проекте
              </Link>
            </li>
            <li>
              <Link to="/contacts" className={styles.link}>
                Контакты
              </Link>
            </li>
            <li>
              <Link to="/privacy" className={styles.link}>
                Политика конфиденциальности
              </Link>
            </li>
            <li>
              <Link to="/categories" className={styles.link}>
                Все навыки
              </Link>
            </li>
            <li>
              <Link to="/blog" className={styles.link}>
                Блог
              </Link>
            </li>
            <li>
              <Link to="/terms" className={styles.link}>
                Пользовательское соглашение
              </Link>
            </li>
          </ul>
        </div>
        <p className={styles.copyright}>SkillSwap — 2025</p>
      </div>
    </footer>
  )
}
