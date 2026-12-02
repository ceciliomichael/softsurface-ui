import type { HTMLAttributes } from "react";
import { cx } from "../../utilities/classes";
import s from "./Card.module.css";
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx(s.card, className)} {...props} />;
}
