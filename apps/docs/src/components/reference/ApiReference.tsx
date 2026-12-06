"use client";
import { useState } from "react";
import { Input } from "../../../../../packages/ui/src";
import { LuSearch } from "react-icons/lu";
import s from "./Reference.module.css";
export function ApiReference({ rows }: { rows: string[][] }) {
  const [query, setQuery] = useState("");
  const visible = rows.filter((row) =>
    row.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className={s.api}>
      <div className={s.apiToolbar}>
        <Input
          aria-label="Filter API properties"
          placeholder="Filter properties..."
          leadingIcon={<LuSearch />}
          value={query}
          onValueChange={setQuery}
        />
        <span>{visible.length} properties</span>
      </div>
      <div className="api-table">
        <div
          className="api-table-scroll"
          tabIndex={0}
          aria-label="API properties"
        >
          <table>
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
              </tr>
            </thead>
            <tbody>
              {visible.map(([prop, type, def]) => (
                <tr key={prop}>
                  <td>
                    <code>{prop}</code>
                  </td>
                  <td>{type}</td>
                  <td>{def}</td>
                </tr>
              ))}
              {!visible.length && (
                <tr>
                  <td colSpan={3}>No matching properties.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
