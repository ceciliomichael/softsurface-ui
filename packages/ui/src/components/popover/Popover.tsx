"use client";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Button, type ButtonProps } from "../button/Button";
import s from "./Popover.module.css";

export interface PopoverProps {
  label: string;
  children: ReactNode;
  triggerContent?: ReactNode;
  triggerVariant?: ButtonProps["variant"];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  disabled?: boolean;
}
export function Popover({
  label,
  children,
  triggerContent,
  triggerVariant = "secondary",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  side = "bottom",
  align = "start",
  disabled = false,
}: PopoverProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen ?? internalOpen;
  const changeOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange],
  );
  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const dismiss = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) changeOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open, changeOpen]);
  return (
    <div
      className={s.root}
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          e.stopPropagation();
          changeOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (
          open &&
          e.relatedTarget &&
          !e.currentTarget.contains(e.relatedTarget)
        )
          changeOpen(false);
      }}
    >
      <Button
        ref={trigger}
        variant={triggerVariant}
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        disabled={disabled}
        onClick={() => changeOpen(!open)}
      >
        {triggerContent ?? label}
      </Button>
      {open && (
        <div
          id={id}
          ref={panel}
          tabIndex={-1}
          className={s.panel}
          data-side={side}
          data-align={align}
        >
          {children}
        </div>
      )}
    </div>
  );
}
