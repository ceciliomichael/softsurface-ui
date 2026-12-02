"use client";
import { Input, type InputProps } from "../input/Input";
import { IconButton } from "../button/Button";
import s from "./NumberInput.module.css";
export interface NumberInputProps
  extends Omit<
    InputProps,
    "type" | "value" | "onChange" | "min" | "max" | "step"
  > {
  value: number | null;
  onChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
}
export function NumberInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  disabled,
  readOnly,
  ...props
}: NumberInputProps) {
  function adjust(direction: number) {
    const next = (value ?? 0) + direction * step;
    onChange(
      Math.max(
        min ?? -Infinity,
        Math.min(max ?? Infinity, Number(next.toPrecision(12))),
      ),
    );
  }
  return (
    <div className={s.group}>
      <IconButton
        label="Decrease value"
        disabled={
          disabled ||
          readOnly ||
          (min !== undefined && value !== null && value <= min)
        }
        onClick={() => adjust(-1)}
      >
        −
      </IconButton>
      <Input
        {...props}
        type="number"
        value={value ?? ""}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        readOnly={readOnly}
        onChange={(e) =>
          onChange(
            Number.isNaN(e.target.valueAsNumber)
              ? null
              : e.target.valueAsNumber,
          )
        }
      />
      <IconButton
        label="Increase value"
        disabled={
          disabled ||
          readOnly ||
          (max !== undefined && value !== null && value >= max)
        }
        onClick={() => adjust(1)}
      >
        +
      </IconButton>
    </div>
  );
}
