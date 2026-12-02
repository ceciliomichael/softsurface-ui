import type { ReactNode } from "react";
import s from "./ButtonGroup.module.css";
export interface ButtonGroupProps {
  children: ReactNode;
  label: string;
  orientation?: "horizontal" | "vertical";
}
export function ButtonGroup({
  children,
  label,
  orientation = "horizontal",
}: ButtonGroupProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={s.group + " " + s[orientation]}
    >
      {children}
    </div>
  );
}
