"use client";
import { useEffect, useRef } from "react";
import { IconButton } from "../button/Button";
import { CloseIcon } from "../../utilities/CloseIcon";
import s from "./Toast.module.css";
export interface ToastProps {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  duration?: number;
}
export function Toast({
  open,
  title,
  description,
  onClose,
  duration = 0,
}: ToastProps) {
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);
  useEffect(() => {
    if (!open || duration <= 0) return;
    const timer = setTimeout(() => close.current(), duration);
    return () => clearTimeout(timer);
  }, [open, duration]);
  return (
    <div className={s.region} aria-live="polite" aria-atomic="true">
      {open && (
        <div className={s.toast}>
          <div>
            <strong>{title}</strong>
            {description && <p>{description}</p>}
          </div>
          <IconButton
            label="Dismiss notification"
            size="sm"
            variant="ghost"
            onClick={onClose}
          >
            <CloseIcon />
          </IconButton>
        </div>
      )}
    </div>
  );
}
