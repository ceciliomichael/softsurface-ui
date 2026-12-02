"use client";
import { useId } from "react";
import { cx } from "../../utilities/classes";
import s from "./Switch.module.css";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  checked,
  onChange,
  label,
  disabled = false,
  className,
}: SwitchProps) {
  const id = useId();
  return (
    <span className={s.label} data-disabled={disabled}>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cx(s.track, className)}
      >
        <span className={s.thumb} aria-hidden="true" />
      </button>
      <label htmlFor={id}>{label}</label>
    </span>
  );
}
