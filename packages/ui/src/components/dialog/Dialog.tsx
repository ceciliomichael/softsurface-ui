"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { IconButton } from "../button/Button";
import s from "./Dialog.module.css";
export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  busy = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  busy?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const el = ref.current;
    if (open && !el?.open) el?.showModal();
    if (!open && el?.open) el.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-labelledby={id}
      aria-describedby={description ? id + "-desc" : undefined}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
    >
      <header className={s.header}>
        <div>
          <h2 id={id}>{title}</h2>
          {description && <p id={id + "-desc"}>{description}</p>}
        </div>
        <IconButton
          label="Close dialog"
          variant="ghost"
          disabled={busy}
          onClick={onClose}
        >
          ×
        </IconButton>
      </header>
      <div className={s.body}>{children}</div>
    </dialog>
  );
}
