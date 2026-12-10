import { ButtonHTMLAttributes, forwardRef, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', fullWidth = false, leadingIcon, trailingIcon, className, children, ...rest }, ref) => {
    const cls = [
      'gds-button',
      `gds-button--${variant}`,
      `gds-button--${size}`,
      fullWidth && 'gds-button--full-width',
      className,
    ].filter(Boolean).join(' ');
    return (
      <button ref={ref} className={cls} {...rest}>
        {leadingIcon}
        {children}
        {trailingIcon}
      </button>
    );
  }
);
Button.displayName = 'Button';
