"use client";
import { useState, type ReactNode } from "react";
import s from "./Accordion.module.css";
export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  defaultOpen?: boolean;
}
function Item({ item }: { item: AccordionItem }) {
  const [open, setOpen] = useState(!!item.defaultOpen);
  return (
    <details
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>
        {item.title}
        <span aria-hidden="true">⌄</span>
      </summary>
      <div className={s.body}>{item.content}</div>
    </details>
  );
}
export function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className={s.root}>
      {items.map((item) => (
        <Item key={item.id} item={item} />
      ))}
    </div>
  );
}
