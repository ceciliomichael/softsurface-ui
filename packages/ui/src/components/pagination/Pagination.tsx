"use client";
import { Button } from "../button/Button";
import s from "./Pagination.module.css";
export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}
export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const total = Math.max(1, Math.floor(totalPages));
  const current = Math.min(total, Math.max(1, Math.floor(page)));
  const pages = [
    ...new Set(
      [1, current - 1, current, current + 1, total].filter(
        (p) => p >= 1 && p <= total,
      ),
    ),
  ].sort((a, b) => a - b);
  return (
    <nav aria-label="Pagination" className={s.nav}>
      <Button
        size="sm"
        disabled={current <= 1}
        onClick={() => onChange(current - 1)}
      >
        Previous
      </Button>
      {pages.map((p, i) => (
        <span key={p} className={s.item}>
          {i > 0 && p - pages[i - 1] > 1 && <span aria-hidden="true">…</span>}
          <Button
            size="sm"
            variant={p === current ? "primary" : "ghost"}
            aria-current={p === current ? "page" : undefined}
            aria-label={"Page " + p}
            onClick={() => onChange(p)}
          >
            {p}
          </Button>
        </span>
      ))}
      <Button
        size="sm"
        disabled={current >= total}
        onClick={() => onChange(current + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
