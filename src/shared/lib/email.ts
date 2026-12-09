const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const normalizeEmail = (value: string): string => value.trim()

export const isValidEmail = (value: string): boolean => EMAIL_PATTERN.test(normalizeEmail(value))
