// components/Modal.tsx
import { ReactNode, useEffect } from "react";

export default function Modal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title?: string;
  children: ReactNode;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="aa-modal__overlay" role="dialog" aria-modal="true" aria-label={title ?? "作品プレビュー"}>
      <div className="aa-modal">
        <div className="aa-modal__header">
          <h3 className="aa-modal__title">{title}</h3>
          <button className="aa-modal__close" onClick={onClose} aria-label="閉じる">×</button>
        </div>
        <div className="aa-modal__body">{children}</div>
      </div>
    </div>
  );
}
