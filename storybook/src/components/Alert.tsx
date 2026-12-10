import { HTMLAttributes, ReactNode } from 'react';

export type AlertRole = 'info' | 'success' | 'warning' | 'danger';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  role?: AlertRole;
  title: string;
  description?: ReactNode;
}

export const Alert = ({ role = 'info', title, description, className, ...rest }: AlertProps) => (
  <div
    className={['gds-alert', `gds-alert--${role}`, className].filter(Boolean).join(' ')}
    role="alert"
    {...rest}
  >
    <span className="gds-alert__icon" aria-hidden />
    <div className="gds-alert__body">
      <strong className="gds-alert__title">{title}</strong>
      {description && <span className="gds-alert__description">{description}</span>}
    </div>
  </div>
);
