import { request } from './client'
import type { CurrentUser, ProfileUpdate, UserCard, UserDetail } from '@/shared/types'

// Сервер возвращает весь список сразу; фильтрация выполняется на фронте.
export const fetchUsers = (): Promise<UserCard[]> => request('users/')

// id — ID пользователя, а не навыка.
export const fetchUserById = (id: number): Promise<UserDetail> => request(`users/${id}/`)

export const getMe = (): Promise<CurrentUser> => request('me/')

export const updateMe = (data: ProfileUpdate): Promise<CurrentUser> =>
  request('me/', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

export const uploadMyAvatar = (file: File): Promise<CurrentUser> => {
  const formData = new FormData()
  formData.append('avatar', file)
  return request('me/', { method: 'PATCH', body: formData })
}
