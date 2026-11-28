import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchUserById } from '@/api/users'
import type { UserDetail } from '@/shared/types'
import { Tag } from '@/shared/ui/Tag'
import { HeartIcon, MoreIcon, ShareIcon, UserIcon } from '@/shared/ui/icons'
import styles from './UserDetailPage.module.css'

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [user, setUser] = useState<UserDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    const loadUser = async () => {
      try {
        setLoading(true)
        const data = await fetchUserById(Number(id))
        setUser(data)
        setError(null)
      } catch {
        setError('Не удалось загрузить данные пользователя')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [id])

  if (loading) {
    return (
      <div className={styles.loading}>
        <p>Загрузка...</p>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className={styles.notFound}>
        <h2>Пользователь не найден</h2>
        <p>Проверьте правильность ссылки или вернитесь на главную</p>
        <Link to="/" className={styles.backLink}>
          На главную
        </Link>
      </div>
    )
  }

  const { skill_offer } = user
  const firstImage = skill_offer.images[0]
  const otherImages = skill_offer.images.slice(1, 3)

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
                {[user.city, user.age && `${user.age} года`]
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
            <button type="button" className={styles.iconButton} aria-label="В избранное">
              <HeartIcon size={24} />
            </button>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Поделиться"
              onClick={() => console.log('Поделиться — заглушка')}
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

          <div className={styles.skillBody}>
            <div className={styles.skillContent}>
              <div className={styles.skillHeader}>
                <h2 className={styles.skillTitle}>{skill_offer.title}</h2>
                <p className={styles.skillCategory}>
                  {skill_offer.subcategory.category_name} / {skill_offer.subcategory.name}
                </p>
              </div>

              <p className={styles.skillDescription}>{skill_offer.description}</p>

              <button
                type="button"
                className={styles.exchangeButton}
                onClick={() => console.log('Предложить обмен — заглушка')}
              >
                Предложить обмен
              </button>
            </div>

            <div className={styles.gallery}>
              {firstImage ? (
                <img
                  src={firstImage.url}
                  alt={skill_offer.title}
                  className={styles.mainImage}
                />
              ) : (
                <div className={styles.galleryPlaceholder}>Нет фото</div>
              )}

              {otherImages.length > 0 && (
                <div className={styles.thumbnails}>
                  {otherImages.map((image) => (
                    <img
                      key={image.id}
                      src={image.url}
                      alt={`${skill_offer.title} ${image.sort}`}
                      className={styles.thumbnail}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}