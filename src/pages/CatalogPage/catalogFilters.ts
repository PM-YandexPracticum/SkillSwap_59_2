export type SearchMode = 'all' | 'learn' | 'teach'
export type AuthorGender = 'any' | 'male' | 'female'

export type CatalogFilters = {
  mode: SearchMode
  gender: AuthorGender
  subcategoryIds: number[]
  cityIds: number[]
  isNewestFirst: boolean
}

const parseIds = (values: string[]): number[] => {
  const ids = values
    .join(',')
    .split(',')
    .filter((part) => /^\d+$/.test(part))
    .map(Number)
    .filter((id) => id > 0)

  return [...new Set(ids)]
}

export const parseCatalogFilters = (params: URLSearchParams): CatalogFilters => {
  const mode = params.get('mode')
  const gender = params.get('gender')

  return {
    mode: mode === 'learn' || mode === 'teach' ? mode : 'all',
    gender: gender === 'male' || gender === 'female' ? gender : 'any',
    subcategoryIds: parseIds(params.getAll('sub')),
    cityIds: parseIds(params.getAll('city')),
    isNewestFirst: params.get('sort') !== 'old',
  }
}

export const writeCatalogFilters = (
  params: URLSearchParams,
  changes: Partial<CatalogFilters>,
): URLSearchParams => {
  const next = new URLSearchParams(params)

  const setParam = (key: string, value: string) => {
    if (value) {
      next.set(key, value)
    } else {
      next.delete(key)
    }
  }

  if (changes.mode !== undefined) setParam('mode', changes.mode === 'all' ? '' : changes.mode)
  if (changes.gender !== undefined) {
    setParam('gender', changes.gender === 'any' ? '' : changes.gender)
  }
  if (changes.subcategoryIds !== undefined) setParam('sub', changes.subcategoryIds.join(','))
  if (changes.cityIds !== undefined) setParam('city', changes.cityIds.join(','))
  if (changes.isNewestFirst !== undefined) setParam('sort', changes.isNewestFirst ? '' : 'old')

  return next
}
