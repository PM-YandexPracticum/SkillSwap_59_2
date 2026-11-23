import type { IconProps } from './types'

export const CloseIcon = ({ size = '100%', ...props }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 24 24" {...props}>
    <path fill="currentColor" d="M16.744 8.287 8.26 16.773c-.29.29-.77.29-1.06 0a.756.756 0 0 1 0-1.06l8.485-8.486c.29-.29.77-.29 1.06 0s.29.77 0 1.06" />
    <path fill="currentColor" d="M16.744 16.773c-.29.29-.77.29-1.06 0L7.198 8.287a.755.755 0 0 1 0-1.06c.29-.29.771-.29 1.061 0l8.485 8.485c.29.29.29.77 0 1.06" />
  </svg>
)