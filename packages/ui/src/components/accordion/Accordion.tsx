"use client";
import { useId, useState, type ReactNode } from "react";
import { Chevron } from "../../utilities/Chevron";
import s from "./Accordion.module.css";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  defaultOpen?: boolean;
}
function Item({ item }: { item: AccordionItem }) {
  const [open, setOpen] = useState(!!item.defaultOpen);
  const id = useId();
  return (
    <div className={s.item} data-open={open}>
      <button
        type="button"
        className={s.trigger}
        id={id + "-trigger"}
        aria-expanded={open}
        aria-controls={id + "-panel"}
        onClick={() => setOpen(!open)}
      >
        <span className={s.title} title={item.title}>
          {item.title}
        </span>
        <Chevron className={s.chevron} />
      </button>
      <div
        className={s.content}
        id={id + "-panel"}
        role="region"
        aria-labelledby={id + "-trigger"}
        inert={!open}
        aria-hidden={!open}
      >
        <div className={s.clip}>
          <div className={s.body}>{item.content}</div>
        </div>
      </div>
    </div>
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
