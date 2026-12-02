"use client";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "../button/Button";
import { Chevron } from "../../utilities/Chevron";
import s from "./DropdownMenu.module.css";
export interface MenuItem {
  id: string;
  label: string;
  onSelect: () => void;
  disabled?: boolean;
  danger?: boolean;
}
export interface DropdownMenuProps {
  label: string;
  items: MenuItem[];
}
export function DropdownMenu({ label, items }: DropdownMenuProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  function show(last = false) {
    let index = last ? items.length - 1 : 0;
    const step = last ? -1 : 1;
    while (index >= 0 && index < items.length && items[index].disabled)
      index += step;
    if (index < 0 || index >= items.length) return;
    setActive(index);
    setOpen(true);
  }
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  useEffect(() => {
    if (open && active >= 0) refs.current[active]?.focus();
  }, [open, active]);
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
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowUp" || e.key === "End" ? -1 : 1;
    let next = e.key === "Home" ? -1 : e.key === "End" ? items.length : active;
    for (let i = 0; i < items.length; i++) {
      next = (next + step + items.length) % items.length;
      if (!items[next].disabled) {
        setActive(next);
        break;
      }
    }
  }
  return (
    <div
      ref={root}
      className={s.root}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <Button
        ref={trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        disabled={!items.some((item) => !item.disabled)}
        onClick={() => (open ? close() : show())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            show(e.key === "ArrowUp");
          }
        }}
      >
        <span className={s.label} title={label}>
          {label}
        </span>
        <Chevron className={s.chevron} />
      </Button>
      {open && (
        <div
          id={id}
          role="menu"
          aria-label={label}
          onKeyDown={key}
          className={s.menu}
        >
          {items.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              tabIndex={-1}
              data-danger={item.danger}
              onFocus={() => setActive(i)}
              onClick={() => {
                close();
                item.onSelect();
              }}
            >
              <span className={s.label} title={item.label}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
