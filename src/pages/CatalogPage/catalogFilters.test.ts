import { describe, expect, it } from 'vitest'
import { parseCatalogFilters, writeCatalogFilters } from './catalogFilters'

const parse = (query: string) => parseCatalogFilters(new URLSearchParams(query))
const write = (query: string, changes: Parameters<typeof writeCatalogFilters>[1]) =>
  writeCatalogFilters(new URLSearchParams(query), changes).toString()

describe('parseCatalogFilters', () => {
  it('без параметров — значения по умолчанию', () => {
    expect(parse('')).toEqual({
      mode: 'all',
      gender: 'any',
      subcategoryIds: [],
      cityIds: [],
      isNewestFirst: true,
    })
  })

  it('читает все фильтры', () => {
    expect(parse('mode=learn&gender=female&sub=12,14&city=3&sort=old')).toEqual({
      mode: 'learn',
      gender: 'female',
      subcategoryIds: [12, 14],
      cityIds: [3],
      isNewestFirst: false,
    })
  })

  it('неизвестные значения режима, пола и сортировки — по умолчанию', () => {
    expect(parse('mode=abc&gender=xyz&sort=new')).toMatchObject({
      mode: 'all',
      gender: 'any',
      isNewestFirst: true,
    })
  })

  it('пустые значения — по умолчанию', () => {
    expect(parse('mode=&gender=&sub=&city=&sort=')).toEqual(parse(''))
  })

  it('в списках отбрасывает нечисла, пустые части, ноль, дроби и отрицательные', () => {
    expect(parse('city=xyz').cityIds).toEqual([])
    expect(parse('city=3,,abc,0,1.5,-2,5,').cityIds).toEqual([3, 5])
  })

  it('убирает повторы в списке', () => {
    expect(parse('sub=4,4,7,4').subcategoryIds).toEqual([4, 7])
  })

  it('объединяет повторяющиеся параметры списков', () => {
    expect(parse('city=3&city=5,3').cityIds).toEqual([3, 5])
  })

  it('при повторе режима берёт первое значение', () => {
    expect(parse('mode=teach&mode=learn').mode).toBe('teach')
  })
})

describe('writeCatalogFilters', () => {
  it('записывает выбранные значения', () => {
    expect(
      write('', {
        mode: 'teach',
        gender: 'male',
        subcategoryIds: [1, 2],
        cityIds: [3],
        isNewestFirst: false,
      }),
    ).toBe('mode=teach&gender=male&sub=1%2C2&city=3&sort=old')
  })

  it('значения по умолчанию убирает из адреса', () => {
    expect(
      write('mode=learn&gender=male&sub=1&city=3&sort=old', {
        mode: 'all',
        gender: 'any',
        subcategoryIds: [],
        cityIds: [],
        isNewestFirst: true,
      }),
    ).toBe('')
  })

  it('не трогает остальные параметры, в том числе поиск', () => {
    expect(write('search=англ&mode=learn&city=3', { cityIds: [3, 5] })).toBe(
      'search=%D0%B0%D0%BD%D0%B3%D0%BB&mode=learn&city=3%2C5',
    )
  })

  it('заменяет повторяющийся параметр одним', () => {
    expect(write('city=3&city=5', { cityIds: [7] })).toBe('city=7')
  })

  it('результат читается обратно без потерь', () => {
    const filters = parse('mode=learn&gender=female&sub=12,14&city=3&sort=old')
    expect(parse(write('', filters))).toEqual(filters)
  })
})
