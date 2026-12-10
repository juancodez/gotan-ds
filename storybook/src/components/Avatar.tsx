import { HTMLAttributes } from 'react';

export type AvatarSize = 'sm' | 'md' | 'lg';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: AvatarSize;
  initials?: string;
  src?: string;
  alt?: string;
}

export const Avatar = ({ size = 'md', initials, src, alt, className, ...rest }: AvatarProps) => {
  const cls = ['gds-avatar', `gds-avatar--${size}`, className].filter(Boolean).join(' ');
  return (
    <span className={cls} role="img" aria-label={alt ?? initials ?? 'Avatar'} {...rest}>
      {src ? (
        <img className="gds-avatar__img" src={src} alt={alt ?? initials ?? ''} />
      ) : initials ? (
        initials.slice(0, 2).toUpperCase()
      ) : (
        <span className="gds-avatar__gradient" aria-hidden />
      )}
    </span>
  );
};
