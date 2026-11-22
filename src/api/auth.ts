import { clearAuthToken, request, setAuthToken } from './client'
import type { AuthResponse, LoginInput, RegisterInput } from '@/shared/types'

export const loginUser = async (data: LoginInput): Promise<AuthResponse> => {
  const result = await request<AuthResponse>(
    'auth/login/',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    },
    false,
  )
  setAuthToken(result.token)
  return result
}

export const registerUser = async (data: RegisterInput): Promise<AuthResponse> => {
  const formData = new FormData()
  formData.append('email', data.email)
  formData.append('password', data.password)
  formData.append('name', data.name)
  formData.append('birth_date', data.birth_date)
  if (data.gender) formData.append('gender', data.gender)
  formData.append('city_id', String(data.city_id))
  formData.append('about', data.about ?? '')
  formData.append('teach_subcategory_id', String(data.teach_subcategory_id))
  formData.append('skill_title', data.skill_title)
  formData.append('skill_description', data.skill_description)
  data.wanted_subcategory_ids.forEach((id) => formData.append('wanted_subcategory_ids', String(id)))
  if (data.avatar) formData.append('avatar', data.avatar)
  data.skill_images?.forEach((file) => formData.append('skill_images', file))

  // Content-Type для FormData браузер выставит сам.
  const result = await request<AuthResponse>(
    'auth/register/',
    { method: 'POST', body: formData },
    false,
  )
  setAuthToken(result.token)
  return result
}

export const logoutUser = async (): Promise<void> => {
  try {
    await request('auth/logout/', { method: 'POST' })
  } finally {
    clearAuthToken()
  }
}
