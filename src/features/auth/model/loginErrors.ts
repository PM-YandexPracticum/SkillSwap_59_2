export const WRONG_CREDENTIALS_MESSAGE =
  'Email или пароль введён неверно. Пожалуйста проверьте правильность введённых данных'

const SERVER_WRONG_CREDENTIALS_MESSAGE = 'Email или пароль введён неверно.'

export const getLoginErrorMessage = (serverMessage: string): string =>
  serverMessage.trim() === SERVER_WRONG_CREDENTIALS_MESSAGE
    ? WRONG_CREDENTIALS_MESSAGE
    : serverMessage
