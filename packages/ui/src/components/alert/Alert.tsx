import type { ReactNode } from "react";
import s from "./Alert.module.css";
export interface AlertProps {
  title: string;
  children?: ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger";
}
export function Alert({ title, children, tone = "neutral" }: AlertProps) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={s.alert + " " + s[tone]}
    >
      <strong>{title}</strong>
      {children && <div>{children}</div>}
    </div>
  );
}
