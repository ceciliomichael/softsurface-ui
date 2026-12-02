"use client";
import { useId, type ReactNode } from "react";
import s from "./Tooltip.module.css";
export function Tooltip({
  content,
  children,
}: {
  content: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <span className={s.wrap}>
      <span className={s.anchor} tabIndex={0} aria-describedby={id}>
        {children}
      </span>
      <span id={id} role="tooltip" className={s.tip}>
        {content}
      </span>
    </span>
  );
}
