import {
  forwardRef,
  useEffect,
  useRef,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import styles from './Checkbox.module.css';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  children?: ReactNode;
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  name?: string;
  value?: string;
  className?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    children,
    checked = false,
    indeterminate = false,
    onChange,
    disabled = false,
    name,
    value,
    className,
    id,
    ...props
  },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (input) {
      input.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const setRefs = (node: HTMLInputElement | null) => {
    (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = node;

    if (typeof ref === 'function') {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const handleChange = () => {
    if (disabled) return;
    if (indeterminate) {
      onChange?.(false);
      return;
    }
    onChange?.(!checked);
  };

  const rootClassName = [
    styles.checkbox,
    disabled ? styles.disabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isMarked = indeterminate || checked;

  const boxClassName = [
    styles.box,
    isMarked ? styles.marked : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={rootClassName}>
      <input
        ref={setRefs}
        type="checkbox"
        className={styles.input}
        checked={checked && !indeterminate}
        disabled={disabled}
        name={name}
        value={value}
        id={id}
        onChange={handleChange}
        {...props}
      />

      <span className={boxClassName} aria-hidden="true">
        {indeterminate ? (
          <span className={styles.icon}>
            {/* TODO: заменить на <MinusIcon /> из shared/ui/Icons */}
            −
          </span>
        ) : checked ? (
          <span className={styles.icon}>
            {/* TODO: заменить на <CheckIcon /> из shared/ui/Icons */}
            ✓
          </span>
        ) : null}
      </span>

      {children && <span className={styles.label}>{children}</span>}
    </label>
  );
});