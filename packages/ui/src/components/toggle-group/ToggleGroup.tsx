"use client";
import type { ReactNode } from "react";
import { Toggle } from "../toggle/Toggle";
import s from "./ToggleGroup.module.css";
export interface ToggleGroupItem {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}
interface ToggleGroupBase {
  label: string;
  items: ToggleGroupItem[];
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
  variant?: "ghost" | "outline";
}
export type ToggleGroupProps = ToggleGroupBase &
  (
    | {
        type?: "single";
        value: string | null;
        onChange: (value: string | null) => void;
      }
    | { type: "multiple"; value: string[]; onChange: (value: string[]) => void }
  );
export function ToggleGroup(props: ToggleGroupProps) {
  const {
    label,
    items,
    disabled,
    orientation = "horizontal",
    size = "md",
    iconOnly = false,
    variant = "ghost",
  } = props;
  return (
    <div
      role="group"
      aria-label={label}
      className={s.group}
      data-orientation={orientation}
    >
      {items.map((item) => {
        const pressed =
          props.type === "multiple"
            ? props.value.includes(item.value)
            : props.value === item.value;
        return (
          <Toggle
            key={item.value}
            label={item.label}
            pressed={pressed}
            iconOnly={iconOnly && !!item.icon}
            size={size}
            variant={variant}
            disabled={disabled || item.disabled}
            onPressedChange={(next) => {
              if (props.type === "multiple")
                props.onChange(
                  next
                    ? [...props.value, item.value]
                    : props.value.filter((value) => value !== item.value),
                );
              else props.onChange(next ? item.value : null);
            }}
          >
            {item.icon}
            {(!iconOnly || !item.icon) && item.label}
          </Toggle>
        );
      })}
    </div>
  );
}
