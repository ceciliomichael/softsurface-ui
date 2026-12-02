"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { IconButton } from "../button/Button";
import { CloseIcon } from "../../utilities/CloseIcon";
import s from "./Dialog.module.css";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: ReactNode;
  actions?: ReactNode;
  actionsAlign?: "start" | "center" | "end";
  busy?: boolean;
  className?: string;
  role?: "dialog" | "alertdialog";
  hideClose?: boolean;
  closeOnBackdrop?: boolean;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  actions,
  actionsAlign = "end",
  busy = false,
  className,
  role,
  hideClose = false,
  closeOnBackdrop = role !== "alertdialog",
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const backdropPressed = useRef(false);
  const id = useId();
  useEffect(() => {
    const el = ref.current;
    if (open && !el?.open) el?.showModal();
    if (!open && el?.open) el.close();
    backdropPressed.current = false;
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={[s.dialog, className].filter(Boolean).join(" ")}
      role={role}
      aria-labelledby={id}
      aria-describedby={description ? id + "-desc" : undefined}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      onPointerDown={(e) => {
        const bounds = e.currentTarget.getBoundingClientRect();
        backdropPressed.current =
          e.target === e.currentTarget &&
          (e.clientX < bounds.left ||
            e.clientX >= bounds.right ||
            e.clientY < bounds.top ||
            e.clientY >= bounds.bottom);
      }}
      onClick={(e) => {
        const bounds = e.currentTarget.getBoundingClientRect();
        const outside =
          e.target === e.currentTarget &&
          (e.clientX < bounds.left ||
            e.clientX >= bounds.right ||
            e.clientY < bounds.top ||
            e.clientY >= bounds.bottom);
        if (closeOnBackdrop && !busy && backdropPressed.current && outside) {
          onClose();
        }
        backdropPressed.current = false;
      }}
    >
      <header className={s.header}>
        <div>
          <h2 id={id}>{title}</h2>
          {description && <p id={id + "-desc"}>{description}</p>}
        </div>
        {!hideClose && (
          <IconButton
            label="Close dialog"
            size="sm"
            variant="ghost"
            disabled={busy}
            onClick={onClose}
          >
            <CloseIcon />
          </IconButton>
        )}
      </header>
      {children != null && <div className={s.body}>{children}</div>}
      {actions != null && (
        <footer className={s.actions} data-align={actionsAlign}>
          {actions}
        </footer>
      )}
    </dialog>
  );
}
