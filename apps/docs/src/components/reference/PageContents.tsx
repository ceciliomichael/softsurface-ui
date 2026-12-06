"use client";
import { useEffect, useState } from "react";
import { sectionId } from "../navigation";
import s from "./Reference.module.css";
export function PageContents({
  page,
  sections,
}: {
  page: string;
  sections: { id: string; title: string }[];
}) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const sync = () => {
      let current = sections[0]?.id;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top < 150)
          current = section.id;
      }
      setActive(current);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [sections]);
  if (!sections.length) return null;
  return (
    <aside className={s.contents}>
      <details open>
        <summary>On this page</summary>
        <nav aria-label="On this page">
          {sections.map((section) => (
            <a
              key={section.id}
              href={"#" + sectionId(page, section.id)}
              aria-current={active === section.id ? "location" : undefined}
            >
              {section.title}
            </a>
          ))}
        </nav>
      </details>
    </aside>
  );
}
