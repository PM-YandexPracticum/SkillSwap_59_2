import type { IconProps } from './types'

export const MoreIcon = ({ size = '100%', ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    {...props}
  >
    <rect
      x="2.5"
      y="2.5"
      width="19"
      height="19"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="8.25" cy="12" r="1" fill="currentColor" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
    <circle cx="15.75" cy="12" r="1" fill="currentColor" />
  </svg>
)