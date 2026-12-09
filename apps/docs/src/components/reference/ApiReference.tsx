"use client";
import { useId, useState } from "react";
import { Input } from "../../../../../packages/ui/src";
import { LuSearch } from "react-icons/lu";
import s from "./Reference.module.css";
export function ApiReference({ rows }: { rows: string[][] }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const visible = rows.filter((row) =>
    row.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const hasDescriptions = rows.some((row) => !!row[3]);
  return (
    <div className={s.api}>
      <div className={s.apiToolbar}>
        <Input
          aria-label="Filter API properties"
          placeholder="Filter properties..."
          leadingIcon={<LuSearch />}
          value={query}
          onValueChange={setQuery}
          aria-controls={id}
        />
        <span aria-live="polite">{visible.length} properties</span>
      </div>
      <div className="api-table">
        <div
          className="api-table-scroll"
          tabIndex={0}
          aria-label="API properties"
        >
          <table id={id}>
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default / required</th>
                {hasDescriptions && <th>Description</th>}
              </tr>
            </thead>
            <tbody>
              {visible.map(([prop, type, def, description]) => (
                <tr key={prop}>
                  <td>
                    <code>{prop}</code>
                  </td>
                  <td>
                    <code className={s.typeText}>{type}</code>
                  </td>
                  <td>{def}</td>
                  {hasDescriptions && <td>{description || "Not specified"}</td>}
                </tr>
              ))}
              {!visible.length && (
                <tr>
                  <td colSpan={hasDescriptions ? 4 : 3}>
                    No matching properties.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
