"use client";
import {
  Children,
  type ButtonHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cx } from "../../utilities/classes";
import s from "./Button.module.css";
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
  ref?: Ref<HTMLButtonElement>;
}
export function Button({
  variant = "secondary",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(s.button, s[variant], s[size], className)}
      {...props}
    >
      {Children.map(children, (child) =>
        typeof child === "string" || typeof child === "number" ? (
          <span
            className={s.label}
            title={typeof child === "string" ? child : undefined}
          >
            {child}
          </span>
        ) : (
          child
        ),
      )}
    </button>
  );
}
export function IconButton({
  label,
  children,
  className,
  ...props
}: ButtonProps & { label: string; children: ReactNode }) {
  return (
    <Button aria-label={label} className={cx(s.icon, className)} {...props}>
      {children}
    </Button>
  );
}
