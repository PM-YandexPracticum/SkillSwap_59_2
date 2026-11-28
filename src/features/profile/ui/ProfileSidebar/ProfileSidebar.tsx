import { RequestsIcon, ExchangesIcon, HeartIcon, SkillsIcon, UserIcon } from '@/shared/ui/icons'
import styles from './ProfileSidebar.module.css'

export type ProfileSidebarItem = 'requests' | 'exchanges' | 'favorites' | 'skills' | 'personal'

export type ProfileSidebarProps = {
  activeItem?: ProfileSidebarItem
  onItemClick?: (id: ProfileSidebarItem) => void
}

const menuItems = [
  {
    id: 'requests',
    label: 'Заявки',
    icon: RequestsIcon,
  },
  {
    id: 'exchanges',
    label: 'Мои обмены',
    icon: ExchangesIcon,
  },
  {
    id: 'favorites',
    label: 'Избранное',
    icon: HeartIcon,
  },
  {
    id: 'skills',
    label: 'Мои навыки',
    icon: SkillsIcon,
  },
  {
    id: 'personal',
    label: 'Личные данные',
    icon: UserIcon,
  },
] as const

export const ProfileSidebar = ({ activeItem = 'personal', onItemClick }: ProfileSidebarProps) => {
  return (
    <nav className={styles.sidebar} aria-label="Меню профиля">
      <ul className={styles.menu}>
        {menuItems.map(({ id, label, icon: Icon }) => (
          <li key={id}>
            <button
              type="button"
              className={`${styles.menuItem} ${id === activeItem ? styles.active : ''}`}
              aria-current={id === activeItem ? 'page' : undefined}
              onClick={() => onItemClick?.(id)}
            >
              <span className={styles.icon}>
                <Icon size={id === 'favorites' ? 20 : 24} aria-hidden="true" />
              </span>
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
