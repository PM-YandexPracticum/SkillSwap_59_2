import { createReturnState, getReturnPath } from './returnPath'

describe('createReturnState', () => {
  it('сохраняет адрес вместе с параметрами и хешем', () => {
    expect(createReturnState({ pathname: '/user/33', search: '?tab=1', hash: '#skills' })).toEqual({
      from: '/user/33?tab=1#skills',
    })
  })
})

describe('getReturnPath', () => {
  it.each(['/user/33', '/?search=йога', '/?type=learn#top', '/nope'])(
    'возвращает внутренний адрес %s',
    (from) => {
      expect(getReturnPath({ from })).toBe(from)
    },
  )

  it.each(['/login', '/register', '/login?x=1', '/register#top', '/login/', '/LOGIN'])(
    'не возвращает на страницу входа или регистрации: %s',
    (from) => {
      expect(getReturnPath({ from })).toBe('/')
    },
  )

  it.each(['https://example.com', '//example.com', '/\\example.com', 'user/33', ''])(
    'не возвращает на внешний или неполный адрес: %s',
    (from) => {
      expect(getReturnPath({ from })).toBe('/')
    },
  )

  it.each([null, undefined, 'строка', {}, { from: 42 }, { from: null }, { from: ['/user/33'] }])(
    'без строки в from ведёт на главную: %o',
    (state) => {
      expect(getReturnPath(state)).toBe('/')
    },
  )
})
