import { InputHTMLAttributes, ReactNode } from 'react';
import { Input, InputState } from './Input';

export interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  helper?: ReactNode;
  state?: InputState;
}

export const Field = ({ label, helper, state = 'default', id, ...rest }: FieldProps) => {
  const fieldId = id ?? `gds-field-${label.replace(/\s+/g, '-').toLowerCase()}`;
  const cls = ['gds-field', state === 'error' && 'gds-field--error', state === 'disabled' && 'gds-field--disabled']
    .filter(Boolean).join(' ');
  return (
    <div className={cls}>
      <label className="gds-field__label" htmlFor={fieldId}>{label}</label>
      <Input id={fieldId} state={state} {...rest} />
      {helper && <span className="gds-field__helper">{helper}</span>}
    </div>
  );
};
