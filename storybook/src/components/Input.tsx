import { forwardRef, InputHTMLAttributes } from 'react';

export type InputState = 'default' | 'focused' | 'error' | 'disabled';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  state?: InputState;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ state = 'default', className, ...rest }, ref) => {
  const cls = [
    'gds-input',
    state === 'focused' && 'gds-input--focused',
    state === 'error' && 'gds-input--error',
    state === 'disabled' && 'gds-input--disabled',
    className,
  ].filter(Boolean).join(' ');
  return <input ref={ref} className={cls} disabled={state === 'disabled'} {...rest} />;
});
Input.displayName = 'Input';
