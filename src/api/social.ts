import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'

export interface FavoriteResponse {
  target_user_id: string
  is_favorite: boolean
  likes_count: number
}

const getSavedFavorites = (): Record<string, boolean> => {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.FAVORITES)
    return saved ? JSON.parse(saved) : {}
  } catch {
    return {}
  }
}

const saveFavorites = (favorites: Record<string, boolean>) => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.FAVORITES, JSON.stringify(favorites))
}

export const setFavorite = async (userId: string, liked: boolean): Promise<FavoriteResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 500))

  const favorites = getSavedFavorites()
  favorites[userId] = liked
  saveFavorites(favorites)

  return {
    target_user_id: userId,
    is_favorite: liked,
    likes_count: liked ? 1 : 0, 
  }
}

export const getFavorites = (): Record<string, boolean> => {
  return getSavedFavorites()
}