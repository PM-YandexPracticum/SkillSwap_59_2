import { forwardRef, type HTMLAttributes, type ReactNode, type CSSProperties } from 'react';
import styles from './Tag.module.css';

export type TagVariant = 'yellow' | 'green' | 'blue' | 'pink' | 'purple' | 'grey' | 'peach';
export type TagSize = 'md' | 'sm';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: TagVariant;
  size?: TagSize;
  isClosable?: boolean;
  onClose?: () => void;
  color?: string;
}

export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  {
    children,
    variant = 'grey',
    size = 'md',
    isClosable = false,
    onClose,
    color,
    className,
    style,
    ...props
  },
  ref,
) {
  const tagClassName = [
    styles.tag,
    styles[variant],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const combinedStyle: CSSProperties = {
    ...(color ? { backgroundColor: color } : {}),
    ...style,
  };

  return (
    <span ref={ref} className={tagClassName} style={combinedStyle} {...props}>
      {children}
      {isClosable && (
        <button
          type="button"
          className={styles.close}
          onClick={(e) => {
            e.stopPropagation();
            onClose?.();
          }}
          aria-label="Убрать"
        >
          {/* TODO: заменить на <CloseIcon /> из shared/ui/Icons, когда иконка будет готова */}
          ×
        </button>
      )}
    </span>
  );
});