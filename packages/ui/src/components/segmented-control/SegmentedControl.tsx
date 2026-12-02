"use client";
import { useId } from "react";
import s from "./SegmentedControl.module.css";
export interface SegmentOption {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface SegmentedControlProps {
  label: string;
  value: string;
  options: SegmentOption[];
  onChange: (value: string) => void;
}
export function SegmentedControl({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps) {
  const id = useId();
  return (
    <div role="group" aria-label={label} className={s.group}>
      {options.map((option) => (
        <label key={option.value}>
          <input
            type="radio"
            name={id}
            checked={option.value === value}
            disabled={option.disabled}
            onChange={() => onChange(option.value)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  );
}
