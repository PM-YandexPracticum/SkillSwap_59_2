import { describe, expect, it } from 'vitest'
import { WRONG_CREDENTIALS_MESSAGE, getLoginErrorMessage } from './loginErrors'

describe('getLoginErrorMessage', () => {
  it('ответ сервера о неверных данных заменяет текстом из макета', () => {
    expect(getLoginErrorMessage('Email или пароль введён неверно.')).toBe(WRONG_CREDENTIALS_MESSAGE)
  })

  it('другие ответы сервера оставляет как есть', () => {
    expect(getLoginErrorMessage('Аккаунт заблокирован.')).toBe('Аккаунт заблокирован.')
    expect(getLoginErrorMessage('Email или пароль введён неверно')).toBe(
      'Email или пароль введён неверно',
    )
  })
})
