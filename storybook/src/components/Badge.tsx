import { HTMLAttributes, ReactNode } from 'react';

export type BadgeRole = 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  role?: BadgeRole;
  children?: ReactNode;
}

export const Badge = ({ role = 'neutral', className, children, ...rest }: BadgeProps) => (
  <span className={['gds-badge', `gds-badge--${role}`, className].filter(Boolean).join(' ')} {...rest}>
    {children}
  </span>
);
