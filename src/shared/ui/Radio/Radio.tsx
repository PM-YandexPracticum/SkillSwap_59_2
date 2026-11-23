import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import styles from './Radio.module.css';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  children?: ReactNode;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { children, className, disabled = false, ...props },
  ref,
) {
  const radioClassName = [styles.radio, disabled && styles.disabled, className]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={radioClassName}>
      <input
        ref={ref}
        type="radio"
        className={`visually-hidden ${styles.input}`}
        disabled={disabled}
        {...props}
      />
      <span className={styles.circle} aria-hidden="true" />
      {children && <span className={styles.label}>{children}</span>}
    </label>
  );
});