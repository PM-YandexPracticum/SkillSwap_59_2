import { describe, expect, it } from 'vitest'
import { isValidEmail, normalizeEmail } from './email'

describe('normalizeEmail', () => {
  it('убирает пробелы по краям', () => {
    expect(normalizeEmail('  test@mail.ru ')).toBe('test@mail.ru')
  })
})

describe('isValidEmail', () => {
  it.each(['test@mail.ru', 'a.b-c@sub.domain.com', '  test@mail.ru  '])('принимает %s', (value) => {
    expect(isValidEmail(value)).toBe(true)
  })

  it.each(['', 'test', 'test@mail', 'test@mail.r', 'test@@mail.ru', 'te st@mail.ru', '@mail.ru'])(
    'отклоняет «%s»',
    (value) => {
      expect(isValidEmail(value)).toBe(false)
    },
  )
})
