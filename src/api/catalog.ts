import { request } from './client'
import type { Category, City, Subcategory } from '@/shared/types'

export const getCities = (): Promise<City[]> => request('cities/')
export const getCategories = (): Promise<Category[]> => request('categories/')
export const getSubcategories = (): Promise<Subcategory[]> => request('subcategories/')
