import type { ReactNode } from "react";
import s from "./FormField.module.css";
export interface FormFieldProps {
  label: string;
  htmlFor: string;
  description?: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
}
export function FormField({
  label,
  htmlFor,
  description,
  error,
  children,
  required,
}: FormFieldProps) {
  return (
    <div className={s.field}>
      <label htmlFor={htmlFor}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {description && (
        <small id={htmlFor + "-description"}>{description}</small>
      )}
      {error && (
        <small id={htmlFor + "-error"} className={s.error}>
          {error}
        </small>
      )}
    </div>
  );
}
