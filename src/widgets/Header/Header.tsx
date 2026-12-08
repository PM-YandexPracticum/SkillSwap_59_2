import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  logout,
  selectAuthCheckError,
  selectAuthUser,
  selectIsAuthChecked,
} from '@/features/auth/model/authSlice'
import { useTheme } from '@/shared/hooks/useTheme'
import {
  ArrowDownIcon,
  BellIcon,
  HeartIcon,
  LampIcon,
  LogoutIcon,
  MoonIcon,
  SearchIcon,
  SkillSwapWordmark,
  SunIcon,
} from '@/shared/ui/icons'
import { CategoryDirectory } from '../CategoryDirectory'
import {
  getNotifications,
  markAllNotificationsRead,
  clearReadNotifications,
} from '@/api/notifications'
import type { Notification } from '@/shared/types'
import { formatNotificationDate } from '@/shared/lib/helpers'
import { createReturnState } from '@/shared/lib/returnPath'

import styles from './Header.module.css'

type OpenedDropdown = 'skills' | 'notification' | 'profile' | null

export interface HeaderProps {
  className?: string
}

export const Header: React.FC<HeaderProps> = ({ className }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()


  const { theme, toggleTheme } = useTheme()
  const themeButtonLabel = theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'

  const dispatch = useAppDispatch()
  const user = useAppSelector(selectAuthUser)
  const isAuthChecked = useAppSelector(selectIsAuthChecked)
  const authCheckError = useAppSelector(selectAuthCheckError)

  const [openedDropdown, setOpenedDropdown] = useState<OpenedDropdown>(null)
  const headerRef = useRef<HTMLElement>(null)
  const skillsPopoverRef = useRef<HTMLDivElement>(null)
  const notificationsPopoverRef = useRef<HTMLDivElement>(null)


  const [notifications, setNotifications] = useState<Notification[]>([])
  const [hasUnread, setHasUnread] = useState(false)
  const [isNotificationsLoading, setIsNotificationsLoading] = useState(false)
  const [notificationsError, setNotificationsError] = useState<string | null>(null)
  const [isNotificationActionLoading, setIsNotificationActionLoading] = useState(false)

  const searchQuery = searchParams.get('search') ?? ''
  const newNotifications = notifications.filter((n) => !n.is_read)
  const readNotifications = notifications.filter((n) => n.is_read)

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
  const handleMarkAllNotificationsRead = async () => {
    if (isNotificationActionLoading || newNotifications.length === 0) return

    try {
      setIsNotificationActionLoading(true)
      await markAllNotificationsRead()

      setNotifications((prev) =>
        prev.map((notification) => ({
          ...notification,
          is_read: true,
          read_at: new Date().toISOString(),
        })),
      )

      setHasUnread(false)
    } catch {
      setNotificationsError('Не удалось прочитать уведомления')
    } finally {
      setIsNotificationActionLoading(false)
    }
  }

  const handleClearReadNotifications = async () => {
    if (isNotificationActionLoading || readNotifications.length === 0) return

    try {
      setIsNotificationActionLoading(true)
      await clearReadNotifications()

      setNotifications((prev) => prev.filter((notification) => !notification.is_read))
    } catch {
      setNotificationsError('Не удалось очистить уведомления')
    } finally {
      setIsNotificationActionLoading(false)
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

    if (location.pathname !== '/' && location.pathname !== '/favorites') {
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

  // Обработка кликов вне меню, прокрутки и нажатий клавиш
  useEffect(() => {
    if (!openedDropdown) return

    const startScrollY = window.scrollY
    const popoverEl = skillsPopoverRef.current
    const notificationsEl = notificationsPopoverRef.current

    if (openedDropdown === 'notification' && notificationsEl) {
      const { top } = notificationsEl.getBoundingClientRect()
      notificationsEl.style.maxBlockSize = `${Math.max(200, Math.floor(window.innerHeight - top - 24))}px`
    }

    const getLimits = () => {
      if (!popoverEl) return { overflow: 0, maxScrollY: startScrollY }

      const prev = popoverEl.style.transform
      popoverEl.style.transform = ''
      const overflow = Math.max(
        0,
        Math.ceil(popoverEl.getBoundingClientRect().bottom + 24 - window.innerHeight),
      )
      popoverEl.style.transform = prev

      return { overflow, maxScrollY: startScrollY + overflow }
    }

    const syncScroll = () => {
      if (openedDropdown === 'notification') {
        if (window.scrollY !== startScrollY) {
          window.scrollTo({ top: startScrollY, behavior: 'instant' as ScrollBehavior })
        }
        return
      }

      if (openedDropdown !== 'skills' || !popoverEl) return

      const { overflow, maxScrollY } = getLimits()
      if (window.scrollY > maxScrollY) {
        window.scrollTo({ top: maxScrollY, behavior: 'instant' as ScrollBehavior })
      }

      const shiftY = Math.min(Math.max(0, window.scrollY - startScrollY), overflow)
      popoverEl.style.transform = shiftY > 0 ? `translateY(-${shiftY}px)` : ''
    }

    const handleWheel = (e: WheelEvent) => {
      if (openedDropdown === 'notification') {
        const target = e.target as HTMLElement | null
        // Разрешаем скролл только внутри окна уведомлений, основную страницу блокируем
        if (!target?.closest(`.${styles.notificationsPopover}`)) {
          e.preventDefault()
        }
        return
      }

      if (openedDropdown === 'skills' && e.deltaY > 0 && window.scrollY >= getLimits().maxScrollY) {
        e.preventDefault()
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDropdowns()
        return
      }

      const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']
      if (!scrollKeys.includes(e.key)) return

      const target = e.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return

      if (openedDropdown === 'notification') {
        if (!target?.closest(`.${styles.notificationsPopover}`)) {
          e.preventDefault()
        }
        return
      }

      const isScrollDownKey = ['ArrowDown', 'PageDown', 'End', ' '].includes(e.key)
      if (
        openedDropdown === 'skills' &&
        isScrollDownKey &&
        window.scrollY >= getLimits().maxScrollY
      ) {
        e.preventDefault()
      }
    }

    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      const isInsidePopoverOrTrigger = target.closest(
        `button, a, input, .${styles.skillsPopover}, .${styles.notificationsPopover}, .${styles.profilePopover}`,
      )

      if (!headerRef.current?.contains(target) || !isInsidePopoverOrTrigger) {
        closeDropdowns()
      }
    }

    syncScroll()

    document.addEventListener('mousedown', handleOutsideClick)
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('scroll', syncScroll, { passive: true })

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('scroll', syncScroll)
      if (popoverEl) popoverEl.style.transform = ''
    }
  }, [openedDropdown])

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
            <SkillSwapWordmark role="img" aria-label="SkillSwap" />
          </Link>
        </div>

        <nav className={styles.menu}>
          <Link to="/about" className={styles.menuLink} onClick={closeDropdowns}>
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
              ref={skillsPopoverRef}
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
            aria-label={themeButtonLabel}
            title={themeButtonLabel}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? (
              <SunIcon size={24} aria-hidden="true" />
            ) : (
              <MoonIcon size={24} aria-hidden="true" />
            )}
          </button>

          {isAuthChecked && !user && !authCheckError && (
            <div className={styles.authButtonsContainer}>
              <Button
                variant="secondary"
                onClick={() => {
                  closeDropdowns()
                  navigate('/login', { state: createReturnState(location) })
                }}
              >
                Войти
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  closeDropdowns()
                  navigate('/register', { state: createReturnState(location) })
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
                  <div ref={notificationsPopoverRef} className={styles.notificationsPopover}>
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
                        {/* Новые уведомления */}
                        <div className={styles.notificationSection}>
                          <div className={styles.popoverHeader}>
                            <h3 className={styles.popoverTitle}>Новые уведомления</h3>
                            {newNotifications.length > 0 && (
                              <button
                                type="button"
                                className={styles.popoverActionButton}
                                onClick={handleMarkAllNotificationsRead}
                                disabled={isNotificationActionLoading}
                              >
                                Прочитать все
                              </button>
                            )}
                          </div>
                          {newNotifications.length > 0 ? (
                            <ul className={styles.notificationList}>
                              {newNotifications.map((notification) => (
                                <li key={notification.id} className={styles.notificationItem}>
                                  <div className={styles.notificationRow}>
                                    <LampIcon className={styles.lampIcon} aria-hidden="true" />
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

                        {/* Просмотренные уведомления */}
                        <div className={styles.notificationSection}>
                          <div className={styles.popoverHeader}>
                            <h3 className={styles.popoverTitle}>Просмотренные</h3>
                            {readNotifications.length > 0 && (
                              <button
                                type="button"
                                className={styles.popoverActionButton}
                                onClick={handleClearReadNotifications}
                                disabled={isNotificationActionLoading}
                              >
                                Очистить
                              </button>
                            )}
                          </div>
                          {readNotifications.length > 0 ? (
                            <ul className={styles.notificationList}>
                              {readNotifications.map((notification) => (
                                <li key={notification.id} className={styles.notificationItem}>
                                  <div className={styles.notificationRow}>
                                    <LampIcon className={styles.lampIcon} aria-hidden="true" />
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
