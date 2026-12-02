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
      <span className={s.control}>
        <input
          {...props}
          type="checkbox"
          onChange={(e) => onChange?.(e.target.checked)}
        />
        <span className={s.surface} aria-hidden="true">
          <svg
            className={s.check}
            viewBox="0 0 14 14"
            fill="none"
            focusable="false"
          >
            <path
              d="M3 7 L6 10 L11 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
      <span>{label}</span>
    </label>
  );
}
