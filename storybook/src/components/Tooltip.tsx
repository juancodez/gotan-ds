import { ReactNode, useState } from 'react';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: ReactNode;
  placement?: TooltipPlacement;
  children: ReactNode;
  defaultVisible?: boolean;
}

export const Tooltip = ({ content, placement = 'top', children, defaultVisible = false }: TooltipProps) => {
  const [visible, setVisible] = useState(defaultVisible);
  return (
    <span
      className={['gds-tooltip', `gds-tooltip--${placement}`].join(' ')}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      <span className="gds-tooltip__trigger" tabIndex={0}>{children}</span>
      {visible && <span className="gds-tooltip__content" role="tooltip">{content}</span>}
    </span>
  );
};
