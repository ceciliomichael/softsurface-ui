import s from "./Progress.module.css";
export interface ProgressProps {
  value: number;
  max?: number;
  label: string;
  showValue?: boolean;
}
export function Progress({
  value,
  max = 100,
  label,
  showValue = true,
}: ProgressProps) {
  const limit = Math.max(1, max);
  const current = Math.max(0, Math.min(limit, value));
  return (
    <div className={s.root}>
      <div className={s.label}>
        <span>{label}</span>
        {showValue && <span>{Math.round((current / limit) * 100)}%</span>}
      </div>
      <progress aria-label={label} value={current} max={limit} />
    </div>
  );
}
