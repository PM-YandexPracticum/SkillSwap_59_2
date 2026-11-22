import { request } from './client'
import type { ExchangeResponse, FavoriteResponse, UserCard } from '@/shared/types'

export const getFavorites = (): Promise<UserCard[]> => request('favorites/')

export const setFavorite = (userId: number, liked: boolean): Promise<FavoriteResponse> =>
  request(`favorites/${userId}/`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ is_favorite: liked }),
  })

export const offerExchange = (userId: number): Promise<ExchangeResponse> =>
  request('exchange-requests/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target_user_id: userId }),
  })
