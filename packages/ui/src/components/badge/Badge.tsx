import type { HTMLAttributes } from "react";
import { cx } from "../../utilities/classes";
import s from "./Badge.module.css";
export function Badge({
  tone = "neutral",
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "success" | "warning" | "danger";
}) {
  return (
    <span className={cx(s.badge, s[tone], className)} {...props}>
      <span
        className={s.label}
        title={typeof children === "string" ? children : undefined}
      >
        {children}
      </span>
    </span>
  );
}
