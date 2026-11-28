import type { IconProps } from './types'

export const ShareIcon = ({ size = '100%', ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    {...props}
  >
    <circle
      cx="18"
      cy="5"
      r="2.5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle
      cx="6"
      cy="12"
      r="2.5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle
      cx="18"
      cy="19"
      r="2.5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M8.2 10.8L15.8 6.2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M8.2 13.2L15.8 17.8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
)