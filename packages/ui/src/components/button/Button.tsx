"use client";
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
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
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(s.button, s[variant], s[size], className)}
      {...props}
    />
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
