import { useEffect, useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { fetchUserById } from '@/api/users'
import { offerExchange, setFavorite } from '@/api/social'
import { selectAuthUser, selectIsAuthChecked } from '@/features/auth/model/authSlice'
import type { UserDetail } from '@/shared/types'
import { Modal } from '@/shared/ui/Modal'
import { Button } from '@/shared/ui/Button'
import { Tag } from '@/shared/ui/Tag'
import { ImageGallery } from '@/shared/ui/ImageGallery'
import { BellIcon, HeartIcon, MoreIcon, ShareIcon, UserIcon } from '@/shared/ui/icons'
import { useAppSelector } from '@/store/hooks'
import { SimilarOffers } from '@/widgets/SimilarOffers'
import { getAgeWord } from '@/shared/lib/helpers'
import defaultImage from '@/shared/ui/ImageGallery/assets/default.png'
import styles from './UserDetailPage.module.css'
import { ClockIcon } from '@/shared/ui/icons'

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const currentUser = useAppSelector(selectAuthUser)
  const isAuthChecked = useAppSelector(selectIsAuthChecked)

  const [user, setUser] = useState<UserDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [exchangeError, setExchangeError] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [exchangeOffered, setExchangeOffered] = useState(false)

  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(0)
  const [isFavoriteSubmitting, setIsFavoriteSubmitting] = useState(false)
  const [favoriteError, setFavoriteError] = useState<string | null>(null)

  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [shareError, setShareError] = useState<string | null>(null)

  useEffect(() => {
    const userId = Number(id)

    if (!id || !/^\d+$/.test(id) || !Number.isSafeInteger(userId) || userId <= 0) {
      navigate('/404', { replace: true })
      return
    }

    let isCancelled = false

    const loadUser = async () => {
      try {
        setLoading(true)
        setError(null)
        setUser(null)

        const data = await fetchUserById(userId)

        if (isCancelled) return

        setUser(data)
        setExchangeOffered(data.exchange_offered)
        setIsLiked(data.is_liked)
        setLikesCount(data.likes_count)
      } catch (err) {
        if (isCancelled) return

        if (err instanceof Error && 'statusCode' in err && err.statusCode === 404) {
          navigate('/404', { replace: true })
          return
        }

        setError('Не удалось загрузить данные пользователя. Попробуйте позже.')
        setUser(null)
      } finally {
        if (!isCancelled) {
          setLoading(false)
        }
      }
    }

    void loadUser()

    return () => {
      isCancelled = true
    }
  }, [id, navigate])

  const handleOfferExchange = async () => {
    if (!isAuthChecked || !currentUser) {
      navigate('/login', { state: { from: location.pathname } })
      return
    }

    if (exchangeOffered) return

    try {
      setIsSubmitting(true)
      setExchangeError(null)
      const response = await offerExchange(Number(id))
      setExchangeOffered(true)
      setIsModalOpen(true)

      if (response.has_unread_notifications) {
        window.dispatchEvent(new Event('notifications:updated'))
      }
    } catch {
      setExchangeError('Не удалось предложить обмен. Попробуйте позже.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleToggleFavorite = async () => {
    if (!isAuthChecked || !currentUser) {
      navigate('/login')
      return
    }

    if (isFavoriteSubmitting) return

    try {
      setIsFavoriteSubmitting(true)
      setFavoriteError(null)
      const response = await setFavorite(Number(id), !isLiked)
      setIsLiked(response.is_favorite)
      setLikesCount(response.likes_count)
    } catch {
      setFavoriteError('Не удалось изменить избранное. Попробуйте позже.')
    } finally {
      setIsFavoriteSubmitting(false)
    }
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setShareError(null)
      setIsShareModalOpen(true)
    } catch {
      setShareError('Не удалось скопировать ссылку. Попробуйте вручную.')
    }
  }

  if (loading) {
    return (
      <div className={styles.loading}>
        <p>Загрузка...</p>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className={styles.loadError} role="alert">
        <p>{error ?? 'Не удалось загрузить данные пользователя'}</p>
      </div>
    )
  }

  const { skill_offer } = user

  const galleryImages = skill_offer.images.map((img) => ({
    url: img.url,
    id: img.id,
  }))

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <aside className={styles.userCard}>
          <div className={styles.userHeader}>
            {user.avatar_url ? (
              <img src={user.avatar_url} alt={user.name} className={styles.avatar} />
            ) : (
              <div className={styles.avatarPlaceholder} aria-hidden="true">
                <UserIcon size={48} />
              </div>
            )}
            <div className={styles.userText}>
              <h1 className={styles.userName}>{user.name}</h1>
              <p className={styles.userMeta}>
                {[user.city, user.age !== null ? `${user.age} ${getAgeWord(user.age)}` : null]
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </div>
          </div>

          {user.about && <p className={styles.userAbout}>{user.about}</p>}

          <div className={styles.skillGroup}>
            <h3 className={styles.skillGroupTitle}>Может научить</h3>
            <div className={styles.tags}>
              <Tag size="md" color={skill_offer.subcategory.color}>
                {skill_offer.title}
              </Tag>
            </div>
          </div>

          <div className={styles.skillGroup}>
            <h3 className={styles.skillGroupTitle}>Хочет научиться</h3>
            <div className={styles.tags}>
              {user.wanted_subcategories.map((sub) => (
                <Tag key={sub.id} size="md" color={sub.color}>
                  {sub.name}
                </Tag>
              ))}
            </div>
          </div>
        </aside>

        <section className={styles.skillCard}>
          <div className={styles.actions}>
            <div className={styles.likesWrapper}>
              <span className={styles.likesCount}>{likesCount}</span>
              <button
                type="button"
                className={styles.iconButton}
                aria-label={isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}
                aria-pressed={isLiked}
                disabled={isFavoriteSubmitting}
                onClick={handleToggleFavorite}
              >
                <HeartIcon size={24} isActive={isLiked} />
              </button>
            </div>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Поделиться"
              onClick={handleShare}
            >
              <ShareIcon size={24} />
            </button>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Ещё"
              onClick={() => console.log('Меню — заглушка')}
            >
              <MoreIcon size={24} />
            </button>
          </div>

          {favoriteError && <p className={styles.favoriteError}>{favoriteError}</p>}
          {shareError && <p className={styles.favoriteError}>{shareError}</p>}

          <div className={styles.skillBody}>
            <div className={styles.skillContent}>
              <div className={styles.skillHeader}>
                <h2 className={styles.skillTitle}>{skill_offer.title}</h2>
                <p className={styles.skillCategory}>
                  {skill_offer.subcategory.category_name} / {skill_offer.subcategory.name}
                </p>
              </div>

              <p className={styles.skillDescription}>{skill_offer.description}</p>

              <div className={styles.exchangeSection}>
                <Button
                  variant={exchangeOffered ? 'secondary' : 'primary'}
                  isFullWidth
                  className={exchangeOffered ? styles.offeredButton : undefined}
                  disabled={isSubmitting || exchangeOffered || currentUser?.id === user.id}
                  onClick={handleOfferExchange}
                >
                  {exchangeOffered ? (
                    <span className={styles.offeredContent}>
                      <ClockIcon size={20} />
                      <span>Обмен предложен</span>
                    </span>
                  ) : currentUser?.id === user.id ? (
                    'Предложить обмен невозможно'
                  ) : (
                    'Предложить обмен'
                  )}
                </Button>
                {exchangeError && <p className={styles.exchangeError}>{exchangeError}</p>}
              </div>
            </div>

            <div className={styles.galleryWrapper}>
              <ImageGallery
                images={galleryImages}
                fallbackImage={defaultImage}
                title={skill_offer.title}
                withNavigation={true}
              />
            </div>
          </div>
        </section>
      </div>

      <SimilarOffers
        key={user.id}
        userId={user.id}
        categoryId={skill_offer.subcategory.category_id}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        ariaLabel="Вы предложили обмен"
      >
        <div className={styles.modalContent}>
          <BellIcon size={100} />
          <h3 className={styles.modalTitle}>Вы предложили обмен</h3>
          <p className={styles.modalText}>
            Теперь дождитесь подтверждения. Вам придёт уведомление.
          </p>
          <Button
            variant="primary"
            className={styles.modalButton}
            onClick={() => setIsModalOpen(false)}
          >
            Готово
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        ariaLabel="Ссылка скопирована"
      >
        <div className={styles.modalContent}>
          <BellIcon size={100} />
          <h3 className={styles.modalTitle}>Ссылка скопирована</h3>
          <p className={styles.modalText}>
            Вы можете поделиться профилем пользователя, вставив ссылку в любое место.
          </p>
          <Button
            variant="primary"
            className={styles.modalButton}
            onClick={() => setIsShareModalOpen(false)}
          >
            Готово
          </Button>
        </div>
      </Modal>
    </div>
  )
}
