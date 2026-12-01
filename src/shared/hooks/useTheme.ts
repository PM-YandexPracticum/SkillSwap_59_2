import { useState } from 'react'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'

type Theme = 'light' | 'dark'

const getCurrentTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getCurrentTheme)

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'

    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)

    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.THEME, nextTheme)
    } catch {
      console.error(`Failed to save to localStorage: ${LOCAL_STORAGE_KEYS.THEME}`)
    }
  }

  return { theme, toggleTheme }
}
