"use client";
import { useEffect, useId, useState, type PointerEvent } from "react";
import { Input } from "../../input/Input";
import { Button } from "../../button/Button";
import {
  clamp,
  formatColor,
  hsvToRgb,
  parseColor,
  rgbToHsv,
  toHex,
  type ColorFormat,
  type Hsva,
} from "../colorMath";
import s from "../ColorPicker.module.css";
interface Props {
  value: string;
  onChange: (value: string) => void;
  format: ColorFormat;
  showAlpha: boolean;
  presets: readonly string[];
  disabled: boolean;
}
export function ColorPickerPanel({
  value,
  onChange,
  format,
  showAlpha,
  presets,
  disabled,
}: Props) {
  const id = useId();
  const [mode, setMode] = useState(format);
  const [localHsv, setHsv] = useState(() => rgbToHsv(parseColor(value)!));
  const actualHsv = rgbToHsv(parseColor(value)!);
  const hsv =
    toHex(hsvToRgb(localHsv), showAlpha) === value
      ? localHsv
      : { ...actualHsv, h: actualHsv.s === 0 ? localHsv.h : actualHsv.h };
  const [draft, setDraft] = useState(() =>
    formatColor(parseColor(value)!, format, showAlpha),
  );
  const [invalid, setInvalid] = useState(false);
  const [copy, setCopy] = useState("Copy");
  useEffect(() => setMode(format), [format]);
  useEffect(() => {
    const rgb = parseColor(value)!;
    setHsv((previous) => {
      if (toHex(hsvToRgb(previous), showAlpha) === value) return previous;
      const next = rgbToHsv(rgb);
      return { ...next, h: next.s === 0 ? previous.h : next.h };
    });
    setDraft(formatColor(rgb, mode, showAlpha));
    setInvalid(false);
    setCopy("Copy");
  }, [value, mode, showAlpha]);
  function update(next: Hsva) {
    setHsv(next);
    const rgb = hsvToRgb(next);
    const hex = toHex(rgb, showAlpha);
    setDraft(formatColor(rgb, mode, showAlpha));
    setInvalid(false);
    onChange(hex);
  }
  function position(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    update({
      ...hsv,
      s: clamp((event.clientX - rect.left) / rect.width),
      v: 1 - clamp((event.clientY - rect.top) / rect.height),
    });
  }
  function commit() {
    if (disabled) return;
    const color = parseColor(draft);
    if (!color) {
      setInvalid(true);
      return;
    }
    const next = toHex(color, showAlpha);
    setDraft(formatColor(color, mode, showAlpha));
    setInvalid(false);
    if (next !== value) onChange(next);
  }
  const hueColor = toHex(hsvToRgb({ h: hsv.h, s: 1, v: 1, a: 1 }));
  return (
    <div className={s.panel} role="group" aria-label="Color controls">
      <div
        className={s.area}
        data-color-area=""
        aria-hidden="true"
        style={{ backgroundColor: hueColor }}
        onPointerDown={(event) => {
          if (disabled || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          position(event);
        }}
        onPointerMove={(event) => {
          if (
            !disabled &&
            event.currentTarget.hasPointerCapture(event.pointerId)
          )
            position(event);
        }}
      >
        <span
          className={s.handle}
          style={{
            left: hsv.s * 100 + "%",
            top: (1 - hsv.v) * 100 + "%",
            backgroundColor: value,
          }}
        />
      </div>
      <div className={s.channel}>
        <label htmlFor={id + "h"}>Hue</label>
        <input
          id={id + "h"}
          className={s.hue}
          type="range"
          min={0}
          max={359}
          value={Math.round(hsv.h) % 360}
          disabled={disabled}
          onChange={(e) => update({ ...hsv, h: Number(e.target.value) })}
        />
      </div>
      <div className={s.channel}>
        <label htmlFor={id + "s"}>Saturation</label>
        <input
          id={id + "s"}
          type="range"
          min={0}
          max={100}
          value={Math.round(hsv.s * 100)}
          disabled={disabled}
          onChange={(e) => update({ ...hsv, s: Number(e.target.value) / 100 })}
        />
      </div>
      <div className={s.channel}>
        <label htmlFor={id + "v"}>Brightness</label>
        <input
          id={id + "v"}
          type="range"
          min={0}
          max={100}
          value={Math.round(hsv.v * 100)}
          disabled={disabled}
          onChange={(e) => update({ ...hsv, v: Number(e.target.value) / 100 })}
        />
      </div>
      {showAlpha && (
        <div className={s.channel}>
          <label htmlFor={id + "a"}>Opacity</label>
          <input
            id={id + "a"}
            type="range"
            min={0}
            max={100}
            value={Math.round(hsv.a * 100)}
            disabled={disabled}
            onChange={(e) =>
              update({ ...hsv, a: Number(e.target.value) / 100 })
            }
          />
        </div>
      )}
      <div className={s.formats}>
        {(["hex", "rgb", "hsl"] as const).map((f) => (
          <Button
            key={f}
            size="sm"
            variant={mode === f ? "secondary" : "ghost"}
            aria-pressed={mode === f}
            disabled={disabled}
            onClick={() => setMode(f)}
          >
            {f.toUpperCase()}
          </Button>
        ))}
      </div>
      <div className={s.editor}>
        <span className={s.swatch}>
          <span style={{ backgroundColor: value }} />
        </span>
        <Input
          aria-label={mode.toUpperCase() + " color value"}
          aria-invalid={invalid || undefined}
          size="sm"
          value={draft}
          disabled={disabled}
          onValueChange={(next) => {
            setDraft(next);
            setInvalid(false);
          }}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commit();
            }
          }}
        />
        <Button
          size="sm"
          variant="ghost"
          disabled={disabled}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(
                formatColor(parseColor(value)!, mode, showAlpha),
              );
              setCopy("Copied");
            } catch {
              setCopy("Unavailable");
            }
          }}
        >
          {copy}
        </Button>
      </div>
      {invalid && (
        <span role="status" className={s.error}>
          Enter a valid color.
        </span>
      )}
      {!!presets.length && (
        <div className={s.presets} aria-label="Preset colors">
          {presets.flatMap((preset, i) => {
            const rgb = parseColor(preset);
            if (!rgb) return [];
            const hex = toHex(rgb, showAlpha);
            return [
              <button
                key={i}
                type="button"
                className={s.swatch}
                aria-label={"Select " + hex}
                aria-pressed={value === hex}
                disabled={disabled}
                onClick={() => onChange(hex)}
              >
                <span style={{ backgroundColor: hex }} />
              </button>,
            ];
          })}
        </div>
      )}
    </div>
  );
}
