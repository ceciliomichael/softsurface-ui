"use client";
import type { CSSProperties, InputHTMLAttributes } from "react";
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
  style,
  ...props
}: SliderProps) {
  const range = Number(max) - Number(min);
  const percent =
    range > 0
      ? Math.max(0, Math.min(100, ((value - Number(min)) / range) * 100))
      : 0;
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
        style={
          { ...style, "--slider-progress": `${percent}%` } as CSSProperties
        }
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.valueAsNumber)}
      />
    </label>
  );
}
