import { request } from './client'
import type { MySkill, SkillImage, SkillUpdate } from '@/shared/types'

export const getMySkill = (): Promise<MySkill> => request('me/skill/')

export const updateMySkill = (data: SkillUpdate): Promise<MySkill> =>
  request('me/skill/', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

export const addMySkillImage = (file: File): Promise<SkillImage> => {
  const formData = new FormData()
  formData.append('image', file)
  return request('me/skill/images/', { method: 'POST', body: formData })
}

export const deleteMySkillImage = (imageId: number): Promise<void> =>
  request<void>(`me/skill/images/${imageId}/`, { method: 'DELETE' })
