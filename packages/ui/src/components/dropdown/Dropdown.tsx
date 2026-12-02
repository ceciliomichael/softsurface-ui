"use client";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Chevron } from "../../utilities/Chevron";
import s from "./Dropdown.module.css";
export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface DropdownProps {
  label: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
}
export function Dropdown({
  label,
  value,
  options,
  onChange,
  disabled,
  placeholder = "Select option",
}: DropdownProps) {
  const id = useId();
  const selectedLabel =
    options.find((o) => o.value === value)?.label ?? placeholder;
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  function show() {
    setActive(
      Math.max(
        0,
        options.findIndex((o) => o.value === value),
      ),
    );
    setOpen(true);
  }
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  function select(index: number) {
    const option = options[index];
    if (option && !option.disabled) {
      onChange(option.value);
      close();
    }
  }
  useEffect(() => {
    if (open) list.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const dismiss = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  function key(e: KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === "Tab") {
      setOpen(false);
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select(active);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowUp" || e.key === "End" ? -1 : 1;
    let index =
      e.key === "Home" ? -1 : e.key === "End" ? options.length : active;
    for (let i = 0; i < options.length; i++) {
      index = (index + step + options.length) % options.length;
      if (!options[index].disabled) {
        setActive(index);
        document
          .getElementById(id + "-" + index)
          ?.scrollIntoView?.({ block: "nearest" });
        break;
      }
    }
  }
  return (
    <div ref={root} className={s.root}>
      <button
        ref={trigger}
        type="button"
        className={s.trigger}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            show();
          }
        }}
      >
        <span className={s.label} title={selectedLabel}>
          {selectedLabel}
        </span>
        <Chevron className={s.chevron} />
      </button>
      {open && (
        <div
          ref={list}
          id={id}
          role="listbox"
          aria-label={label}
          tabIndex={-1}
          aria-activedescendant={active >= 0 ? id + "-" + active : undefined}
          onKeyDown={key}
          className={s.menu}
        >
          {options.map((o, i) => (
            <div
              key={o.value}
              id={id + "-" + i}
              role="option"
              aria-selected={o.value === value}
              aria-disabled={o.disabled}
              className={s.option}
              data-active={active === i}
              onPointerMove={() => {
                if (!o.disabled) setActive(i);
              }}
              onClick={() => select(i)}
            >
              <span className={s.label} title={o.label}>
                {o.label}
              </span>
              {o.value === value && (
                <span className={s.mark} aria-hidden="true">
                  ✓
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
