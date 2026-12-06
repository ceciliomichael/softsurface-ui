"use client";
import { useEffect, useRef, useState } from "react";
import { Dialog, Input } from "../../../../../packages/ui/src";
import { LuSearch, LuArrowUpRight } from "react-icons/lu";
import { searchEntries, destinationFor } from "../navigation";
import s from "./DocsShell.module.css";

export function DocsSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const term = query.trim().toLowerCase();
  const results = searchEntries
    .filter((item) =>
      (
        item.name +
        " " +
        ("group" in item ? item.group : "") +
        " " +
        ("description" in item ? item.description : "")
      )
        .toLowerCase()
        .includes(term),
    )
    .slice(0, term ? 30 : 10);
  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      const frame = requestAnimationFrame(() => input.current?.focus());
      return () => cancelAnimationFrame(frame);
    }
  }, [open]);
  useEffect(() => {
    if (open)
      resultsRef.current
        ?.querySelector('[data-active="true"]')
        ?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [index, query, open]);
  function select(id: string) {
    location.hash = id;
    onOpenChange(false);
  }
  return (
    <Dialog
      title="Search documentation"
      size="lg"
      open={open}
      onOpenChange={onOpenChange}
    >
      <div className={s.searchDialog}>
        <Input
          ref={input}
          aria-label="Search all documentation"
          placeholder="Search components, guides and playgrounds..."
          leadingIcon={<LuSearch />}
          value={query}
          onValueChange={(value) => {
            setQuery(value);
            setIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              setIndex((i) =>
                Math.max(
                  0,
                  Math.min(
                    results.length - 1,
                    i + (event.key === "ArrowDown" ? 1 : -1),
                  ),
                ),
              );
            }
            if (event.key === "Enter" && results[index]) {
              event.preventDefault();
              select(results[index].id);
            }
          }}
        />
        <div
          ref={resultsRef}
          className={s.searchResults}
          role="list"
          aria-label="Search results"
        >
          {results.map((item, i) => (
            <div role="listitem" key={item.id}>
              <a
                href={"#" + item.id}
                data-active={i === index}
                onClick={() => onOpenChange(false)}
              >
                <span>
                  <strong>{item.name}</strong>
                  <small>
                    {"group" in item
                      ? String(item.group)
                      : destinationFor(item.id) === "components"
                        ? "Components"
                        : "Documentation"}
                  </small>
                </span>
                <LuArrowUpRight />
              </a>
            </div>
          ))}
          {!results.length && (
            <p role="status">No results. Try a component name or topic.</p>
          )}
        </div>
        <small className={s.searchHint}>
          ↑ ↓ Navigate · Enter Open · Esc Close
        </small>
      </div>
    </Dialog>
  );
}
