import { HTMLAttributes, ReactNode } from 'react';

export type CardElevation = 'default' | 'raised';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: CardElevation;
  title?: string;
  children?: ReactNode;
}

export const Card = ({ elevation = 'default', title, className, children, ...rest }: CardProps) => (
  <div className={['gds-card', elevation === 'raised' && 'gds-card--raised', className].filter(Boolean).join(' ')} {...rest}>
    {title && <h3 className="gds-card__title">{title}</h3>}
    {children && <div className="gds-card__body">{children}</div>}
  </div>
);
