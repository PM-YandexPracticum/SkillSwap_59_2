import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import styles from './Input.module.css'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  variant?: 'default' | 'search'
  iconLeft?: ReactNode
  iconRight?: ReactNode
  isError?: boolean
  errorText?: string
  onIconRightClick?: () => void
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    variant = 'default',
    iconLeft,
    iconRight,
    onIconRightClick,
    isError = false,
    errorText,
    id,
    type,
    className,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`
  const isSearch = variant === 'search'
  const hasErrorText = isError && Boolean(errorText)
  const inputType = type ?? (isSearch ? 'search' : 'text')
  const describedBy =
    [ariaDescribedBy, hasErrorText && errorId].filter(Boolean).join(' ') || undefined

  const wrapperClassName = className ? `${styles.input} ${className}` : styles.input
  const controlClassName = isSearch ? `${styles.control} ${styles.search}` : styles.control
  const fieldClassName = [
    styles.field,
    iconLeft && styles.fieldWithIconLeft,
    iconRight && styles.fieldWithIconRight,
    isError && styles.fieldError,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={wrapperClassName}>
      {label && (
        <label className={isSearch ? 'visually-hidden' : styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className={controlClassName}>
        <input
          ref={ref}
          id={inputId}
          type={inputType}
          className={fieldClassName}
          aria-invalid={isError || undefined}
          aria-describedby={describedBy}
          {...props}
        />
        {iconLeft && (
          <span className={`${styles.icon} ${styles.iconLeft}`} aria-hidden="true">
            {iconLeft}
          </span>
        )}
        {iconRight &&
          (onIconRightClick ? (
            <button
              type="button"
              className={`${styles.icon} ${styles.iconRight}`}
              onClick={onIconRightClick}
              aria-label="Переключить видимость данных"
            >
              {iconRight}
            </button>
          ) : (
            <span className={`${styles.icon} ${styles.iconRight}`} aria-hidden="true">
              {iconRight}
            </span>
          ))}
      </div>
      {hasErrorText && (
        <p id={errorId} className={styles.errorText}>
          {errorText}
        </p>
      )}
    </div>
  )
})
