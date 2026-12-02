"use client";
import type { InputHTMLAttributes } from "react";
import s from "./Slider.module.css";
export interface SliderProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type" | "value" | "onChange"
  > {
  label: string;
  value: number;
  onChange: (value: number) => void;
}
export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  ...props
}: SliderProps) {
  return (
    <label className={s.group}>
      <span>
        {label}
        <output aria-hidden="true">{value}</output>
      </span>
      <input
        {...props}
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.valueAsNumber)}
      />
    </label>
  );
}
