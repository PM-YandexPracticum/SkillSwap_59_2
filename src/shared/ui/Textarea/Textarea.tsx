import { forwardRef, useId, type ReactNode, type TextareaHTMLAttributes } from 'react'
import styles from './Textarea.module.css'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  icon?: ReactNode
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, icon, id, rows = 4, className, ...props },
  ref,
) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const wrapperClassName = className ? `${styles.textarea} ${className}` : styles.textarea
  const fieldClassName = icon ? `${styles.field} ${styles.fieldWithIcon}` : styles.field

  return (
    <div className={wrapperClassName}>
      {label && (
        <label className={styles.label} htmlFor={textareaId}>
          {label}
        </label>
      )}
      <div className={styles.control}>
        <textarea ref={ref} id={textareaId} rows={rows} className={fieldClassName} {...props} />
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
    </div>
  )
})
