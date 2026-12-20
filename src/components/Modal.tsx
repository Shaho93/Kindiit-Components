import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "../utils";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  /** Buttons unten rechts */
  actions?: ReactNode;
  /** "md" = Dialog, "full" = großes Fenster (z. B. Demo in iframe) */
  size?: "sm" | "md" | "full";
  closeLabel?: string;
};

/**
 * Dialog auf Basis von <dialog>: Fokus bleibt im Fenster, Esc schließt,
 * Klick auf den Hintergrund schließt ebenfalls.
 */
export function Modal({ open, onClose, title, children, actions, size = "md", closeLabel = "Schließen" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cx("kd-modal", `kd-modal--${size}`)}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="kd-modal__bar">
        <strong className="kd-modal__title">{title}</strong>
        <button type="button" className="kd-modal__close" onClick={onClose}>
          {closeLabel}
        </button>
      </div>
      <div className="kd-modal__body">{children}</div>
      {actions && <div className="kd-modal__actions">{actions}</div>}
    </dialog>
  );
}
