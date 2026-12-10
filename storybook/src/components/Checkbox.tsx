import { useState } from 'react';

export interface CheckboxProps {
  checked?: boolean;
  disabled?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  'aria-label'?: string;
}

export const Checkbox = ({ checked, defaultChecked = false, disabled = false, onChange, ...rest }: CheckboxProps) => {
  const [internal, setInternal] = useState(defaultChecked);
  const isChecked = checked ?? internal;
  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    setInternal(next);
    onChange?.(next);
  };
  const cls = [
    'gds-checkbox',
    isChecked && 'gds-checkbox--checked',
    disabled && 'gds-checkbox--disabled',
  ].filter(Boolean).join(' ');
  return (
    <span
      className={cls}
      role="checkbox"
      aria-checked={isChecked}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={toggle}
      onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } }}
      {...rest}
    />
  );
};
