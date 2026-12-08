import { ROUTES } from './constants'

type ReturnLocation = {
  pathname: string
  search: string
  hash: string
}

const AUTH_PATHS: string[] = [ROUTES.LOGIN, ROUTES.REGISTER]

export const createReturnState = ({ pathname, search, hash }: ReturnLocation) => ({
  from: pathname + search + hash,
})

export const getReturnPath = (state: unknown): string => {
  const from = typeof state === 'object' && state !== null && 'from' in state ? state.from : null

  if (
    typeof from !== 'string' ||
    !from.startsWith('/') ||
    from.startsWith('//') ||
    from.startsWith('/\\')
  ) {
    return ROUTES.HOME
  }

  const pathname = from.split(/[?#]/)[0].replace(/\/+$/, '').toLowerCase()

  return AUTH_PATHS.includes(pathname) ? ROUTES.HOME : from
}
