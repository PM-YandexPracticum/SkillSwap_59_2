import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchUsers } from '@/api/users'
import { setFavorite, getFavorites } from '@/api/social'
import { useAppSelector } from '@/store/hooks'
import { ROUTES } from '@/shared/lib/constants'
import { UserCard } from '@/entities/user/ui/UserCard'
import type { User } from '@/shared/types'

type UserWithLikes = User & {
  is_liked: boolean
  likes_count: number
}

export default function CatalogPage() {
  const [users, setUsers] = useState<UserWithLikes[]>([])
  const [pendingLikes, setPendingLikes] = useState<Set<string>>(new Set())
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const navigate = useNavigate()
  const currentUser = useAppSelector((state) => state.auth.user)
  const isAuth = Boolean(currentUser)

  useEffect(() => {
    fetchUsers()
      .then((data) => {
        const savedFavorites = getFavorites()
        const usersWithLikes = data.map((user) => ({
          ...user,
          is_liked: savedFavorites[user.id] || false,
          likes_count: 0, 
        }))
        setUsers(usersWithLikes)
      })
      .catch(() => setErrorMsg('Не удалось загрузить пользователей'))
  }, [])

  const handleLikeToggle = useCallback(
    async (userId: string) => {
      if (!isAuth) {
        navigate(ROUTES.LOGIN)
        return
      }

      if (pendingLikes.has(userId)) return

      const targetUser = users.find((u) => u.id === userId)
      if (!targetUser) return

      const newLikedValue = !targetUser.is_liked

      setPendingLikes((prev) => new Set(prev).add(userId))
      setErrorMsg(null)

      try {
        const response = await setFavorite(userId, newLikedValue)
        
        setUsers((prevUsers) =>
          prevUsers.map((u) =>
            u.id === userId
              ? {
                  ...u,
                  is_liked: response.is_favorite,
                  likes_count: u.likes_count + (response.is_favorite ? 1 : -1),
                }
              : u
          )
        )
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Ошибка при обновлении избранного'
        setErrorMsg(message)
      } finally {
        setPendingLikes((prev) => {
          const next = new Set(prev)
          next.delete(userId)
          return next
        })
      }
    },
    [isAuth, navigate, pendingLikes, users]
  )

  return (
    <main style={{ padding: '20px' }}>
      <h1 style={{ marginBottom: '20px' }}>Каталог пользователей</h1>
      
      {errorMsg && (
        <div style={{ color: 'red', marginBottom: '16px', padding: '12px', background: '#fde8e8', borderRadius: '8px' }}>
          {errorMsg}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {users.map((user) => (
          <UserCard
            key={user.id} 
            user={user}
            onLikeToggle={handleLikeToggle}
            onDetailsClick={(id) => navigate(`/user/${id}`)} 
          />
        ))}
      </div>
    </main>
  )
}