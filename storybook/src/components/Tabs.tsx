import { useState } from 'react';

export interface TabItem { value: string; label: string; }
export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export const Tabs = ({ items, value, defaultValue, onChange }: TabsProps) => {
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = value ?? internal;

  return (
    <div className="gds-tabs" role="tablist">
      {items.map(item => {
        const isActive = item.value === active;
        const isHovered = item.value === hovered && !isActive;
        const cls = [
          'gds-tab',
          isActive && 'gds-tab--active',
          isHovered && 'gds-tab--hovered',
        ].filter(Boolean).join(' ');
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={cls}
            onClick={() => { setInternal(item.value); onChange?.(item.value); }}
            onMouseEnter={() => setHovered(item.value)}
            onMouseLeave={() => setHovered(null)}
          >
            <span>{item.label}</span>
            <span className="gds-tab__underline" />
          </button>
        );
      })}
    </div>
  );
};
