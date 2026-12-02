"use client";
import { useId } from "react";
import s from "./Switch.module.css";
export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
}
export function Switch({ checked, onChange, label, disabled }: SwitchProps) {
  const id = useId();
  return (
    <label className={s.label} htmlFor={id}>
      <input
        id={id}
        className={s.input}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className={s.track} aria-hidden="true">
        <span />
      </span>
      {label}
    </label>
  );
}
