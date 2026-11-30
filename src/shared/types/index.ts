/** Общие типы приложения. Поля ответов API названы как в JSON сервера. */
/** Режим фильтра на фронте: сервер такого поля не возвращает. */
export type SkillType = 'teach' | 'learn'

export type Gender = 'male' | 'female' | null

export interface City {
  id: number
  name: string
}

export interface Subcategory {
  id: number
  name: string
  category_id: number
  category_name: string
  color: string
  sort: number
}

export interface Category {
  id: number
  name: string
  sort: number
  color: string
  subcategories: Subcategory[]
}

export interface WantedSubcategoryCard {
  id: number
  name: string
  category_id: number
  color: string
}

export interface SkillOfferCard {
  title: string
  subcategory_id: number
  category_id: number
  color: string
}

export interface UserCard {
  id: number
  name: string
  age: number | null
  gender: Gender
  city: string | null
  city_id: number | null
  about: string
  avatar_url: string | null
  date_joined: string
  wanted_subcategories: WantedSubcategoryCard[]
  skill_offer: SkillOfferCard
  likes_count: number
  is_liked: boolean
}

export interface UserBase {
  id: number
  name: string
  age: number | null
  gender: Gender
  city: string | null
  about: string
  avatar_url: string | null
  wanted_subcategories: Subcategory[]
}

export interface SkillImage {
  id: number
  sort: number
  url: string
}

export interface UserSkillDetail {
  title: string
  description: string
  subcategory: Subcategory
  color: string
  images: SkillImage[]
}

export interface MySkill extends UserSkillDetail {
  id: number
  author: UserBase
  likes_count: number
  is_liked: boolean
  exchange_offered: boolean
}

export interface SkillUpdate {
  subcategory_id?: number
  title?: string
  description?: string
}

export interface UserDetail extends UserBase {
  skill_offer: UserSkillDetail
  likes_count: number
  is_liked: boolean
  exchange_offered: boolean
}

export interface CurrentUser extends UserBase {
  email: string
  birth_date: string | null
  city_id: number | null
  has_unread_notifications: boolean
}

export interface LoginInput {
  email: string
  password: string
}

export interface RegisterInput extends LoginInput {
  name: string
  birth_date: string
  gender?: Gender
  city_id: number
  about?: string
  wanted_subcategory_ids: number[]
  teach_subcategory_id: number
  skill_title: string
  skill_description: string
  avatar?: File | null
  skill_images?: File[]
}

export interface AuthResponse {
  token: string
  user: CurrentUser
}

export interface ProfileUpdate {
  email?: string
  name?: string
  birth_date?: string | null
  gender?: Gender
  city_id?: number | null
  about?: string
  password?: string
}

export interface FavoriteResponse {
  target_user_id: number
  is_favorite: boolean
  likes_count: number
}

export interface Notification {
  id: number
  type: 'exchange_offered'
  message: string
  target_user_id: number | null
  exchange_request_id: number | null
  created_at: string
  read_at: string | null
  is_read: boolean
}

export interface NotificationsResponse {
  items: Notification[]
  has_unread_notifications: boolean
}

export interface ExchangeResponse {
  exchange_request_id: number
  target_user_id: number
  exchange_offered: boolean
  notification: Notification | null
  has_unread_notifications: boolean
}
