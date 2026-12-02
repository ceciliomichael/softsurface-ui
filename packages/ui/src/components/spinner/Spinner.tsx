import s from "./Spinner.module.css";
export function Spinner({
  label = "Loading",
  size = "md",
}: {
  label?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span
      role="status"
      aria-label={label}
      className={s.spinner + " " + s[size]}
    />
  );
}
