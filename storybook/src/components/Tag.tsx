import { HTMLAttributes, ReactNode } from 'react';

export type TagRole = 'brand' | 'success' | 'warning' | 'danger' | 'info';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  role?: TagRole;
  onRemove?: () => void;
  children?: ReactNode;
}

export const Tag = ({ role = 'brand', onRemove, className, children, ...rest }: TagProps) => (
  <span className={['gds-tag', `gds-tag--${role}`, className].filter(Boolean).join(' ')} {...rest}>
    {children}
    {onRemove && (
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove"
        style={{
          background: 'transparent',
          border: 0,
          padding: 0,
          marginLeft: 2,
          color: 'currentColor',
          cursor: 'pointer',
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        ×
      </button>
    )}
  </span>
);
