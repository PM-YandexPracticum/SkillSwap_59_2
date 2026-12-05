const API_URL = 'https://beluza.pythonanywhere.com/api/'
const TOKEN_KEY = 'skillswap_token'

let inMemoryToken: string | null = null

export const getAuthToken = (): string | null => {
  try {
    return localStorage.getItem(TOKEN_KEY) || inMemoryToken
  } catch {
    return inMemoryToken
  }
}

export const setAuthToken = (token: string): void => {
  inMemoryToken = token
  try {
    localStorage.setItem(TOKEN_KEY, token)
  } catch {
    return
  }
}

export const clearAuthToken = (): void => {
  inMemoryToken = null
  try {
    localStorage.removeItem(TOKEN_KEY)
  } catch {
    return
  }
}

// Как checkResponse в учебном burger-api.ts: ошибка превращается в Error.
const checkResponse = async <T>(response: Response): Promise<T> => {
  if (response.status === 204) return undefined as T

  const data = (await response.json().catch(() => null)) as unknown
  if (!response.ok) {
    const firstError = data && typeof data === 'object' ? Object.values(data)[0] : null
    const message = Array.isArray(firstError) ? firstError[0] : firstError
    throw Object.assign(
      new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос к серверу'),
      { statusCode: response.status },
    )
  }
  return data as T
}

export const request = <T>(path: string, options: RequestInit = {}, withToken = true): Promise<T> => {
  const headers = new Headers(options.headers)
  const token = withToken ? getAuthToken() : null
  if (token) headers.set('Authorization', `Token ${token}`)

  return fetch(`${API_URL}${path}`, { ...options, headers }).then((response) => {
    if (response.status === 401) clearAuthToken()
    return checkResponse<T>(response)
  })
}