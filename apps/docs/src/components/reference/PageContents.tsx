"use client";
import { useEffect, useState } from "react";
import s from "./Reference.module.css";
type Section = { id: string; title: string };
export function PageContents({
  page,
  sections,
  discover = false,
  mobile = false,
}: {
  page: string;
  sections: Section[];
  discover?: boolean;
  mobile?: boolean;
}) {
  const [discovered, setDiscovered] = useState<Section[]>([]);
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    if (!discover) return;
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main article [data-doc-prose] > h2[id], main article #interactive-preview h2[id]",
      ),
    );
    setDiscovered(
      headings.map((heading) => ({
        id: heading.id,
        title: heading.textContent?.trim().replace(/\s*#$/, "") ?? heading.id,
      })),
    );
  }, [page, discover]);
  const items = discover ? discovered : sections;
  useEffect(() => {
    const sync = () => {
      let current = items[0]?.id;
      for (const section of items) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top < 140)
          current = section.id;
      }
      setActive(current);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [items]);
  if (!items.length) return null;
  return (
    <aside
      className={
        s.contents + (mobile ? " " + s.mobileContents : " " + s.desktopContents)
      }
    >
      <details open={mobile ? undefined : true}>
        <summary>On this page</summary>
        <nav aria-label="On this page">
          {items.map((section) => (
            <a
              key={section.id}
              href={"#" + section.id}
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
