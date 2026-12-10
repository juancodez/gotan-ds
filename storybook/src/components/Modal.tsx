import { ReactNode } from 'react';

export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps {
  open: boolean;
  size?: ModalSize;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  onDismiss?: () => void;
}

export const Modal = ({ open, size = 'md', title, children, actions, onDismiss }: ModalProps) => {
  if (!open) return null;
  return (
    <div className="gds-modal-overlay" onClick={onDismiss}>
      <div
        className={['gds-modal', `gds-modal--${size}`].join(' ')}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="modal-title" className="gds-modal__title">{title}</h2>
        <div className="gds-modal__body">{children}</div>
        {actions && <div className="gds-modal__actions">{actions}</div>}
      </div>
    </div>
  );
};
