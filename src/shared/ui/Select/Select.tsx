import {
  forwardRef,
  useState,
  useRef,
  useEffect,
  useId,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react'
import { ArrowDownIcon } from '../icons/ArrowDownIcon'
import styles from './Select.module.css'

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
  name?: string
  labelId?: string
  isError?: boolean
}

export const Select = forwardRef<HTMLDivElement, SelectProps>(function Select(
  {
    options,
    value,
    onChange,
    placeholder = 'Не указано',
    disabled = false,
    name,
    labelId,
    isError = false,
    className,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const [isOpen, setIsOpen] = useState(false)
  const selectRef = useRef<HTMLDivElement>(null)
  const triggerId = useId()

  const currentOption = options.find((opt) => opt.value === value)
  const displayText = currentOption ? currentOption.label : placeholder
  const isPlaceholder = !currentOption

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleOptionClick = (optionValue: string) => {
    if (disabled) return
    onChange(optionValue)
    setIsOpen(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return

    if (event.key === 'Escape') {
      setIsOpen(false)
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setIsOpen((prev) => !prev)
    }
  }

  const rootClassName = [
    styles.select,
    disabled ? styles.disabled : '',
    isOpen ? styles.open : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={(node) => {
        ;(selectRef as React.MutableRefObject<HTMLDivElement | null>).current = node
        if (typeof ref === 'function') {
          ref(node)
        } else if (ref) {
          ref.current = node
        }
      }}
      className={rootClassName}
      {...props}
    >
      <button
        id={labelId ? triggerId : undefined}
        type="button"
        className={isError ? `${styles.trigger} ${styles.triggerError}` : styles.trigger}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-disabled={disabled}
        aria-labelledby={labelId ? `${labelId} ${triggerId}` : undefined}
        aria-invalid={isError || undefined}
        aria-describedby={ariaDescribedBy}
      >
        <span className={`${styles.value} ${isPlaceholder ? styles.placeholder : ''}`}>
          {displayText}
        </span>

        <span className={styles.arrow} aria-hidden="true">
          <ArrowDownIcon size={24} />
        </span>
      </button>

      {isOpen && !disabled && (
        <ul className={styles.dropdown} role="listbox">
          {options.map((option) => (
            <li
              key={option.value}
              className={`${styles.option} ${option.value === value ? styles.selected : ''}`}
              onClick={() => handleOptionClick(option.value)}
              role="option"
              aria-selected={option.value === value}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}

      {name && <input type="hidden" name={name} value={value} />}
    </div>
  )
})
