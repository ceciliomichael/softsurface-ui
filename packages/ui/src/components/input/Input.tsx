"use client";
import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
  Ref,
} from "react";
import { cx } from "../../utilities/classes";
import s from "./Input.module.css";
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}
export function Input({
  className,
  leadingIcon,
  trailingIcon,
  ref,
  ...props
}: InputProps) {
  const field = (
    <input
      ref={ref}
      className={cx(
        s.field,
        !!leadingIcon && s.leading,
        !!trailingIcon && s.trailing,
        className,
      )}
      {...props}
    />
  );
  if (!leadingIcon && !trailingIcon) return field;
  return (
    <span className={s.wrap}>
      {leadingIcon && (
        <span className={cx(s.icon, s.start)} aria-hidden="true">
          {leadingIcon}
        </span>
      )}
      {field}
      {trailingIcon && (
        <span className={cx(s.icon, s.end)} aria-hidden="true">
          {trailingIcon}
        </span>
      )}
    </span>
  );
}
export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx(s.field, s.textarea, className)} {...props} />;
}
