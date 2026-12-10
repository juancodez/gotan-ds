export interface RadioProps {
  checked?: boolean;
  disabled?: boolean;
  onChange?: () => void;
  'aria-label'?: string;
}

export const Radio = ({ checked = false, disabled = false, onChange, ...rest }: RadioProps) => {
  const cls = [
    'gds-radio',
    checked && 'gds-radio--checked',
    disabled && 'gds-radio--disabled',
  ].filter(Boolean).join(' ');
  return (
    <span
      className={cls}
      role="radio"
      aria-checked={checked}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={() => !disabled && onChange?.()}
      onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !disabled) { e.preventDefault(); onChange?.(); } }}
      {...rest}
    />
  );
};
