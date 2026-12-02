"use client";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cx } from "../../utilities/classes";
import s from "./Input.module.css";
export type InputProps = InputHTMLAttributes<HTMLInputElement>;
export function Input({ className, ...props }: InputProps) {
  return <input className={cx(s.field, className)} {...props} />;
}
export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx(s.field, s.textarea, className)} {...props} />;
}
