import type { HTMLAttributes } from "react";
import { cx } from "../../utilities/classes";
import s from "./Skeleton.module.css";
export function Skeleton({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props} aria-hidden="true" className={cx(s.skeleton, className)} />
  );
}
