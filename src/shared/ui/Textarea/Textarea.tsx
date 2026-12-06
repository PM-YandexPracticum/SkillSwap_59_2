import { forwardRef, useId, type ReactNode, type TextareaHTMLAttributes } from 'react'
import styles from './Textarea.module.css'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  icon?: ReactNode
  isError?: boolean
  errorText?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    label,
    icon,
    isError = false,
    errorText,
    id,
    rows = 4,
    className,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const errorId = `${textareaId}-error`
  const hasErrorText = isError && Boolean(errorText)
  const describedBy =
    [ariaDescribedBy, hasErrorText && errorId].filter(Boolean).join(' ') || undefined

  const wrapperClassName = className ? `${styles.textarea} ${className}` : styles.textarea
  const fieldClassName = [styles.field, icon && styles.fieldWithIcon, isError && styles.fieldError]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={wrapperClassName}>
      {label && (
        <label className={styles.label} htmlFor={textareaId}>
          {label}
        </label>
      )}
      <div className={styles.control}>
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={fieldClassName}
          aria-invalid={isError || undefined}
          aria-describedby={describedBy}
          {...props}
        />
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
      {hasErrorText && (
        <p id={errorId} className={styles.errorText}>
          {errorText}
        </p>
      )}
    </div>
  )
})
