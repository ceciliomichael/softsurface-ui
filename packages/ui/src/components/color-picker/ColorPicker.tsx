"use client";
import "../../utilities/focusModality";
import { useRef } from "react";
import { Popover } from "../popover/Popover";
import { useControllableState } from "../../utilities/useControllableState";
import { useFormReset } from "../../utilities/useFormReset";
import { cx } from "../../utilities/classes";
import type {
  ControlSize,
  FieldVariant,
  OpenState,
  RootProps,
  ValueState,
} from "../../utilities/types";
import { parseColor, toHex, type ColorFormat } from "./colorMath";
import { ColorPickerPanel } from "./internal/ColorPickerPanel";
import s from "./ColorPicker.module.css";
export type { ColorFormat } from "./colorMath";
export interface ColorPickerProps
  extends RootProps<"div", "onChange">,
    ValueState<string>,
    OpenState {
  label?: string;
  name?: string;
  form?: string;
  disabled?: boolean;
  size?: ControlSize;
  variant?: FieldVariant;
  presentation?: "popover" | "inline";
  format?: ColorFormat;
  showAlpha?: boolean;
  presets?: readonly string[];
}
const defaultPresets = [
  "#527DAD",
  "#4F947B",
  "#B48746",
  "#C36A6A",
  "#9580B8",
  "#222222",
  "#FFFFFF",
];
function normalize(value: string, alpha: boolean) {
  return toHex(parseColor(value) ?? { r: 82, g: 125, b: 173, a: 1 }, alpha);
}
export function ColorPicker({
  value: controlled,
  defaultValue = "#527DAD",
  onValueChange,
  label = "Color",
  name,
  form,
  disabled = false,
  size = "md",
  variant = "default",
  presentation = "popover",
  format = "hex",
  showAlpha = false,
  presets = defaultPresets,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ref,
  ...native
}: ColorPickerProps) {
  const [value, setValue, reset] = useControllableState(
    controlled,
    normalize(defaultValue, showAlpha),
    onValueChange,
  );
  const actual = normalize(value, showAlpha);
  const field = useRef<HTMLInputElement>(null);
  useFormReset(field, reset, form);
  const panel = (
    <ColorPickerPanel
      value={actual}
      onChange={setValue}
      format={format}
      showAlpha={showAlpha}
      presets={presets}
      disabled={disabled}
    />
  );
  return (
    <div {...native} ref={ref} className={cx(s.root, className)}>
      {presentation === "inline" ? (
        panel
      ) : (
        <Popover
          label={label}
          open={open}
          defaultOpen={defaultOpen}
          onOpenChange={onOpenChange}
          panelWidth={300}
          disabled={disabled}
          triggerProps={{
            size,
            variant:
              variant === "outline"
                ? "outline"
                : variant === "ghost"
                  ? "ghost"
                  : "secondary",
            className: s.trigger,
            "aria-label": label + ": " + actual,
          }}
          triggerContent={
            <>
              <span className={s.swatch}>
                <span style={{ backgroundColor: actual }} />
              </span>
              <span className={s.colorValue}>{actual}</span>
            </>
          }
        >
          {panel}
        </Popover>
      )}
      <input
        type="hidden"
        ref={field}
        name={name}
        form={form}
        value={actual}
        disabled={disabled}
      />
    </div>
  );
}
