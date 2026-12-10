import { useState } from 'react';

export interface SelectOption { value: string; label: string; }
export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  open?: boolean;
  onChange?: (value: string) => void;
}

export const Select = ({ options, value, defaultValue, placeholder = 'Select an option', open: controlledOpen, onChange }: SelectProps) => {
  const [internalOpen, setInternalOpen] = useState(controlledOpen ?? false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const isOpen = controlledOpen ?? internalOpen;
  const selectedValue = value ?? internalValue;
  const selected = options.find(o => o.value === selectedValue);

  return (
    <div className={['gds-select', isOpen && 'gds-select--open'].filter(Boolean).join(' ')}>
      <button
        type="button"
        className="gds-select__trigger"
        onClick={() => setInternalOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{selected?.label ?? placeholder}</span>
        <span className="gds-select__chevron" />
      </button>
      {isOpen && (
        <div className="gds-select__menu" role="listbox">
          {options.map(o => (
            <div
              key={o.value}
              role="option"
              aria-selected={o.value === selectedValue}
              className={['gds-select__item', o.value === selectedValue && 'gds-select__item--selected'].filter(Boolean).join(' ')}
              onClick={() => {
                setInternalValue(o.value);
                onChange?.(o.value);
                setInternalOpen(false);
              }}
            >
              {o.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
