"use client";
import type { InputHTMLAttributes } from "react";
import s from "./Checkbox.module.css";
export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  label: string;
  onChange?: (checked: boolean) => void;
}
export function Checkbox({ label, onChange, ...props }: CheckboxProps) {
  return (
    <label className={s.label}>
      <input
        {...props}
        type="checkbox"
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}
