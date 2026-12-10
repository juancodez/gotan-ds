import { useState } from 'react';

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  'aria-label'?: string;
}

export const Switch = ({ checked, defaultChecked = false, disabled = false, onChange, ...rest }: SwitchProps) => {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked ?? internal;
  const toggle = () => {
    if (disabled) return;
    const next = !isOn;
    setInternal(next);
    onChange?.(next);
  };
  const cls = [
    'gds-switch',
    isOn && 'gds-switch--on',
    disabled && 'gds-switch--disabled',
  ].filter(Boolean).join(' ');
  return (
    <span
      className={cls}
      role="switch"
      aria-checked={isOn}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={toggle}
      onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } }}
      {...rest}
    />
  );
};
