"use client";
import { useEffect, useRef } from "react";
import { cx } from "../../utilities/classes";
import type { RootProps, OpenState } from "../../utilities/types";
import { useControllableState } from "../../utilities/useControllableState";
import { IconButton } from "../button/Button";
import { CloseIcon } from "../../utilities/CloseIcon";
import s from "./Toast.module.css";
export interface ToastProps
  extends RootProps<"div", "title" | "onChange">,
    OpenState {
  title: string;
  description?: string;
  dismissLabel?: string;
  duration?: number;
}
export function Toast({
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  title,
  description,
  dismissLabel = "Dismiss notification",
  duration = 0,
  className,
  ...props
}: ToastProps) {
  const [open, setOpen] = useControllableState(
    controlled,
    defaultOpen,
    onOpenChange,
  );
  const close = useRef(setOpen);
  useEffect(() => {
    close.current = setOpen;
  }, [setOpen]);
  useEffect(() => {
    if (!open || duration <= 0) return;
    const timer = setTimeout(() => close.current(false), duration);
    return () => clearTimeout(timer);
  }, [open, duration]);
  return (
    <div
      {...props}
      className={cx(s.region, className)}
      aria-live={props["aria-live"] ?? "polite"}
      aria-atomic="true"
    >
      {open && (
        <div className={s.toast}>
          <div>
            <strong>{title}</strong>
            {description && <p>{description}</p>}
          </div>
          <IconButton
            label={dismissLabel}
            size="sm"
            variant="ghost"
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </IconButton>
        </div>
      )}
    </div>
  );
}
