import { request } from './client'
import type { NotificationsResponse } from '@/shared/types'

export const getNotifications = (): Promise<NotificationsResponse> => request('notifications/')

export const markAllNotificationsRead = (): Promise<void> =>
  request<void>('notifications/read-all/', { method: 'POST' })

export const clearReadNotifications = (): Promise<void> =>
  request<void>('notifications/clear/', { method: 'POST' })
