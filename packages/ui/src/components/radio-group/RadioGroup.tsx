"use client";
import { useId } from "react";
import s from "./RadioGroup.module.css";
export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface RadioGroupProps {
  label: string;
  value: string;
  options: RadioOption[];
  onChange: (value: string) => void;
  name?: string;
  description?: string;
  disabled?: boolean;
}
export function RadioGroup({
  label,
  value,
  options,
  onChange,
  name,
  description,
  disabled,
}: RadioGroupProps) {
  const id = useId();
  return (
    <fieldset
      className={s.group}
      disabled={disabled}
      aria-describedby={description ? id + "-description" : undefined}
    >
      <legend>{label}</legend>
      {description && (
        <p id={id + "-description"} className={s.description}>
          {description}
        </p>
      )}
      {options.map((option) => (
        <label key={option.value} className={s.option}>
          <input
            type="radio"
            name={name ?? id}
            value={option.value}
            checked={value === option.value}
            disabled={option.disabled}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
