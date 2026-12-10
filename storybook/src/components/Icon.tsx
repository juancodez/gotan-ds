import { SVGAttributes } from 'react';

export type IconName = 'check' | 'close' | 'chevron' | 'search' | 'info' | 'warn' | 'plus' | 'minus';
export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  name: IconName;
  size?: IconSize;
  'aria-label'?: string;
}

const paths: Record<IconName, JSX.Element> = {
  check:   <polyline points="4 12 10 18 20 6" />,
  close:   <><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></>,
  chevron: <polyline points="6 9 12 15 18 9" />,
  search:  <><circle cx="11" cy="11" r="6" /><line x1="16" y1="16" x2="20" y2="20" /></>,
  info:    <><circle cx="12" cy="12" r="10" /><line x1="12" y1="11" x2="12" y2="17" /><line x1="12" y1="7" x2="12" y2="8" /></>,
  warn:    <><polygon points="12 3 22 21 2 21 12 3" /><line x1="12" y1="10" x2="12" y2="15" /><line x1="12" y1="18" x2="12" y2="19" /></>,
  plus:    <><line x1="12" y1="4" x2="12" y2="20" /><line x1="4" y1="12" x2="20" y2="12" /></>,
  minus:   <line x1="4" y1="12" x2="20" y2="12" />,
};

export const Icon = ({ name, size = 'md', className, 'aria-label': ariaLabel, ...rest }: IconProps) => (
  <svg
    className={['gds-icon', `gds-icon--${size}`, className].filter(Boolean).join(' ')}
    viewBox="0 0 24 24"
    aria-hidden={ariaLabel ? undefined : true}
    aria-label={ariaLabel}
    role={ariaLabel ? 'img' : undefined}
    {...rest}
  >
    {paths[name]}
  </svg>
);
