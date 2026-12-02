import type { IconProps } from './types'

export const LampIcon = ({ size = '100%', ...props }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 35 35"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M7.567 22.417a11.5 11.5 0 0 1-.984-4.657c0-6.175 4.85-11.177 10.834-11.177 5.983 0 10.833 5.004 10.833 11.177a11.5 11.5 0 0 1-.983 4.657M17.417.75v1.667m16.666 15h-1.666m-30 0H.75M29.2 5.632 28.022 6.81m-21.21.002L5.633 5.633m15.979 23.962c1.683-.545 2.36-2.087 2.55-3.637.056-.463-.325-.848-.792-.848H11.545a.806.806 0 0 0-.813.89c.186 1.547.656 2.677 2.44 3.593m8.44.002-8.44-.002m8.44.002c-.202 3.242-1.139 4.525-4.184 4.488-3.256.06-4.006-1.528-4.256-4.49"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)
