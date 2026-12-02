"use client";
import {
  cloneElement,
  Fragment,
  isValidElement,
  useId,
  type ReactNode,
} from "react";
import { cx } from "../../utilities/classes";
import type { RootProps } from "../../utilities/types";
import s from "./Tooltip.module.css";
export interface TooltipProps extends RootProps<"span", "content"> {
  content: ReactNode;
  children: ReactNode;
}
export function Tooltip({
  content,
  children,
  className,
  ...props
}: TooltipProps) {
  const id = useId();
  const child =
    isValidElement<{ tabIndex?: number; "aria-describedby"?: string }>(
      children,
    ) && children.type !== Fragment
      ? children
      : null;
  const trigger = child
    ? cloneElement(child, {
        tabIndex: child.props.tabIndex ?? 0,
        "aria-describedby": [child.props["aria-describedby"], id]
          .filter(Boolean)
          .join(" "),
      })
    : children;
  return (
    <span {...props} className={cx(s.wrap, className)}>
      <span
        className={s.anchor}
        tabIndex={child ? undefined : 0}
        aria-describedby={child ? undefined : id}
      >
        {trigger}
      </span>
      <span id={id} role="tooltip" className={s.tip}>
        {content}
      </span>
    </span>
  );
}
