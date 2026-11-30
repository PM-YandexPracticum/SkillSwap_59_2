export interface FavoriteResponse {
  target_user_id: string
  is_favorite: boolean
  likes_count: number
}

const STORAGE_KEY = 'skillswap_favorites'

const getSavedFavorites = (): Record<string, boolean> => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : {}
  } catch {
    return {}
  }
}

const saveFavorites = (favorites: Record<string, boolean>) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
}

export const setFavorite = async (userId: string, liked: boolean): Promise<FavoriteResponse> => {
  // Имитируем задержку сети (500мс), чтобы проверить блокировку кнопки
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