import type { ReactNode } from "react";
import s from "./Table.module.css";
export function Table({
  columns,
  children,
  caption,
}: {
  columns: ReactNode[];
  children: ReactNode;
  caption?: string;
}) {
  return (
    <div className={s.wrap}>
      <table className={s.table}>
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((column, i) => (
              <th scope="col" key={i}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
