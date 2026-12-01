import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { logout } from '@/features/auth/model/authSlice'
import { ArrowDownIcon, BellIcon, HeartIcon, LogoutIcon, SearchIcon } from '@/shared/ui/icons'
import { CategoryDirectory } from '../CategoryDirectory'
import { getNotifications } from '@/api/notifications'
import type { Notification } from '@/shared/types'
import { formatNotificationDate } from '@/shared/lib/helpers'

import styles from './Header.module.css'

type OpenedDropdown = 'skills' | 'notification' | 'profile' | null

export interface HeaderProps {
  className?: string
}

export const Header: React.FC<HeaderProps> = ({ className }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const dispatch = useAppDispatch()
  const { user, isAuthChecked, authCheckError } = useAppSelector((state) => state.auth)

  const [openedDropdown, setOpenedDropdown] = useState<OpenedDropdown>(null)
  const headerRef = useRef<HTMLElement>(null)

  const [notifications, setNotifications] = useState<Notification[]>([])
  const [hasUnread, setHasUnread] = useState(false)
  const [isNotificationsLoading, setIsNotificationsLoading] = useState(false)
  const [notificationsError, setNotificationsError] = useState<string | null>(null)

  const searchQuery = searchParams.get('search') ?? ''

  const loadNotifications = async () => {
    try {
      setIsNotificationsLoading(true)
      setNotificationsError(null)
      const data = await getNotifications()
      setNotifications(data.items)
      setHasUnread(data.has_unread_notifications)
    } catch {
      setNotificationsError('Не удалось загрузить уведомления')
    } finally {
      setIsNotificationsLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      void loadNotifications()
    }

    const handleNotificationsUpdate = () => {
      if (user) {
        void loadNotifications()
      }
    }

    window.addEventListener('notifications:updated', handleNotificationsUpdate)
    return () => {
      window.removeEventListener('notifications:updated', handleNotificationsUpdate)
    }
  }, [user])

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value

    if (location.pathname !== '/') {
      const nextParams = new URLSearchParams()
      if (value) {
        nextParams.set('search', value)
      }
      const queryString = nextParams.toString()
      navigate(queryString ? `/?${queryString}` : '/')
      return
    }

    setSearchParams(
      (prevParams) => {
        const nextParams = new URLSearchParams(prevParams)
        if (value) {
          nextParams.set('search', value)
        } else {
          nextParams.delete('search')
        }
        return nextParams
      },
      { replace: true },
    )
  }

  const toggleDropdown = (menu: Exclude<OpenedDropdown, null>) => {
    setOpenedDropdown((prev) => (prev === menu ? null : menu))
  }

  const closeDropdowns = () => setOpenedDropdown(null)

  const handleLogout = async () => {
    await dispatch(logout())
    closeDropdowns()
    navigate('/')
  }

  useEffect(() => {
    if (openedDropdown === 'notification') {
      void loadNotifications()
    }
  }, [openedDropdown])

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        closeDropdowns()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDropdowns()
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const newNotifications = notifications.filter((n) => !n.is_read)
  const readNotifications = notifications.filter((n) => n.is_read)

  return (
    <header
      ref={headerRef}
      className={[styles.header, user && styles.headerAuthorized, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={styles.container}>
        <div className={styles.logoContainer}>
          <Link to="/" className={styles.logoIcon} onClick={closeDropdowns}>
            <img src="/images/icons/logo.svg" alt="logo" />
          </Link>
        </div>

        <nav className={styles.menu}>
          <Link to="/about" className={styles.menuLink}>
            О&nbsp;проекте
          </Link>
          <div className={styles.dropdownWrapper}>
            <button
              type="button"
              className={styles.menuLink}
              onClick={() => toggleDropdown('skills')}
              aria-expanded={openedDropdown === 'skills'}
            >
              <span>Все&nbsp;навыки</span>
              <span className={styles.arrowIcon}>
                <ArrowDownIcon size={24} />
              </span>
            </button>

            <div
              className={`${styles.skillsPopover} ${
                openedDropdown === 'skills' ? styles.popoverVisible : ''
              }`}
            >
              <CategoryDirectory />
            </div>
          </div>
        </nav>

        <div className={styles.searchWrapper}>
          <Input
            variant="search"
            label="Поиск навыков"
            placeholder="Искать навык"
            iconLeft={<SearchIcon size={20} />}
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        <div className={styles.groupeRight}>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="переключить тему"
            onClick={() => console.log('заглушка темной темы')}
          >
            <img src="/images/icons/moon.svg" alt="" />
          </button>
          {isAuthChecked && !user && !authCheckError && (
            <div className={styles.authButtonsContainer}>
              <Button
                variant="secondary"
                onClick={() => {
                  closeDropdowns()
                  navigate('/login')
                }}
              >
                Войти
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  closeDropdowns()
                  navigate('/register')
                }}
              >
                Зарегистрироваться
              </Button>
            </div>
          )}

          {isAuthChecked && user && (
            <div className={styles.userControls}>
              <div className={styles.dropdownWrapper}>
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => toggleDropdown('notification')}
                  aria-expanded={openedDropdown === 'notification'}
                  aria-label="Уведомления"
                >
                  <BellIcon size={24} />
                  {hasUnread && <span className={styles.badge} aria-hidden="true" />}
                </button>

                {openedDropdown === 'notification' && (
                  <div className={styles.notificationsPopover}>
                    {isNotificationsLoading ? (
                      <div style={{ padding: '20px', textAlign: 'center' }}>Загрузка...</div>
                    ) : notificationsError ? (
                      <div style={{ padding: '20px', color: 'var(--color-error)' }}>
                        {notificationsError}
                      </div>
                    ) : notifications.length === 0 ? (
                      <div style={{ padding: '20px', textAlign: 'center' }}>Нет уведомлений</div>
                    ) : (
                      <>
                        <div className={styles.notificationSection}>
                          <div className={styles.popoverHeader}>
                            <h3 className={styles.popoverTitle}>Новые уведомления</h3>
                            {newNotifications.length > 0 && (
                              <button type="button" className={styles.popoverActionButton}>
                                Прочитать все
                              </button>
                            )}
                          </div>
                          {newNotifications.length > 0 ? (
                            <ul className={styles.notificationList}>
                              {newNotifications.map((notification) => (
                                <li key={notification.id} className={styles.notificationItem}>
                                  <div className={styles.notificationRow}>
                                    <img
                                      src="/images/icons/lamp.svg"
                                      alt=""
                                      className={styles.lampIcon}
                                    />
                                    <div className={styles.notificationContent}>
                                      <h4 className={styles.notificationItemTitle}>
                                        {notification.message}
                                      </h4>
                                      <p className={styles.notificationSubtext}>
                                        Перейдите в профиль, чтобы обсудить детали
                                      </p>
                                    </div>
                                    <span className={styles.notificationDate}>
                                      {notification.created_at
                                        ? formatNotificationDate(notification.created_at)
                                        : ''}
                                    </span>
                                  </div>
                                  {notification.target_user_id && (
                                    <Button
                                      variant="primary"
                                      onClick={() => {
                                        closeDropdowns()
                                        navigate(`/user/${notification.target_user_id}`)
                                      }}
                                    >
                                      Перейти
                                    </Button>
                                  )}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p style={{ color: 'var(--color-text-secondary)' }}>
                              Нет новых уведомлений
                            </p>
                          )}
                        </div>

                        <div className={styles.notificationSection}>
                          <div className={styles.popoverHeader}>
                            <h3 className={styles.popoverTitle}>Просмотренные</h3>
                            {readNotifications.length > 0 && (
                              <button type="button" className={styles.popoverActionButton}>
                                Очистить
                              </button>
                            )}
                          </div>
                          {readNotifications.length > 0 ? (
                            <ul className={styles.notificationList}>
                              {readNotifications.map((notification) => (
                                <li key={notification.id} className={styles.notificationItem}>
                                  <div className={styles.notificationRow}>
                                    <img
                                      src="/images/icons/lamp.svg"
                                      alt=""
                                      className={styles.lampIcon}
                                    />
                                    <div className={styles.notificationContent}>
                                      <h4 className={styles.notificationItemTitle}>
                                        {notification.message}
                                      </h4>
                                      <p className={styles.notificationSubtext}>
                                        Перейдите в профиль, чтобы обсудить детали
                                      </p>
                                    </div>
                                    <span className={styles.notificationDate}>
                                      {notification.created_at
                                        ? formatNotificationDate(notification.created_at)
                                        : ''}
                                    </span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p style={{ color: 'var(--color-text-secondary)' }}>
                              Нет просмотренных уведомлений
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                )}

                <Link
                  to="/favorites"
                  className={styles.iconButton}
                  aria-label="Избранное"
                  onClick={closeDropdowns}
                >
                  <HeartIcon size={22} />
                </Link>
              </div>

              <div className={styles.dropdownWrapper}>
                <button
                  type="button"
                  className={styles.profileTrigger}
                  onClick={() => toggleDropdown('profile')}
                  aria-expanded={openedDropdown === 'profile'}
                >
                  <span
                    className={[styles.userName, user.name?.length > 20 && styles.userNameOverflow]
                      .filter(Boolean)
                      .join(' ')}
                    title={user.name}
                  >
                    {user.name}
                  </span>
                  <img
                    src={user.avatar_url || '/images/avatar.jpg'}
                    alt={user.name}
                    className={styles.avatar}
                  />
                </button>

                {openedDropdown === 'profile' && (
                  <div className={styles.profilePopover}>
                    <Link to="/profile" className={styles.profileMenuItem} onClick={closeDropdowns}>
                      Личный&nbsp;кабинет
                    </Link>

                    <button type="button" className={styles.profileMenuItem} onClick={handleLogout}>
                      <span>Выйти&nbsp;из&nbsp;аккаунта</span>
                      <LogoutIcon size={20} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
