"use client";
import { useEffect, useState } from "react";
import { examples } from "./examples";
import { destinationFor } from "./navigation";
import { useDocsNavigation } from "./shell/useDocsNavigation";
import { DocsHeader } from "./shell/DocsHeader";
import { DocsSidebar, MobileNavigation } from "./shell/DocsSidebar";
import { DocsSearch } from "./shell/DocsSearch";
import { OverviewPage } from "./pages/OverviewPage";
import { DocumentPage } from "./pages/DocumentPage";
import type { DocumentResource, ComponentReference } from "../content/types";
import { CatalogPage } from "./pages/CatalogPage";
import { ComponentPage } from "./pages/ComponentPage";
import { PlaygroundPage } from "./pages/PlaygroundPage";
import s from "./shell/DocsShell.module.css";
import p from "./pages/DocsPages.module.css";

export default function Docs({
  initialPage = "introduction",
  resource,
  component,
  sourceVersion,
}: {
  initialPage?: string;
  resource?: DocumentResource;
  component?: ComponentReference;
  sourceVersion?: string;
}) {
  const page = initialPage;
  useDocsNavigation(page);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [search, setSearch] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setMobile(false);
    setSearch(false);
  }, [page]);
  useEffect(() => {
    try {
      if (localStorage.getItem("softsurface-theme") === "dark") {
        setTheme("dark");
        document.documentElement.dataset.theme = "dark";
      }
      const font = localStorage.getItem("softsurface-font");
      const families: Record<string, string> = {
        geist: "var(--font-geist-sans), sans-serif",
        inter: "var(--font-inter), sans-serif",
        segoe: '"Segoe UI", sans-serif',
        arial: "Arial, sans-serif",
      };
      if (font && families[font])
        document.documentElement.style.setProperty("--ss-font", families[font]);
    } catch {}
  }, []);
  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("softsurface-theme", next);
    } catch {}
  }
  const destination = destinationFor(page);
  const sidebar =
    destination === "installation" || destination === "components";
  const item = examples.find((entry) => entry.id === page);
  return (
    <>
      <a className={s.skip} href="#main-content">
        Skip to content
      </a>
      <DocsHeader
        page={page}
        theme={theme}
        onTheme={toggle}
        onSearch={() => setSearch(true)}
        onMenu={() => setMobile(true)}
      />
      <div className={sidebar ? s.layout : s.full}>
        {sidebar && <DocsSidebar page={page} />}
        <main
          id="main-content"
          tabIndex={-1}
          className={
            "content " +
            p.main +
            " " +
            (sidebar
              ? p.referenceMain
              : destination === "playground"
                ? p.workspaceMain
                : p.overviewMain)
          }
          key={destination === "playground" ? "playground" : page}
        >
          {destination === "introduction" ? (
            <OverviewPage />
          ) : destination === "playground" ? (
            <PlaygroundPage page={page} />
          ) : item && component && resource ? (
            <ComponentPage
              item={item}
              reference={component}
              resource={resource}
              sourceVersion={sourceVersion}
            />
          ) : page === "components" ? (
            <CatalogPage resource={resource} />
          ) : resource ? (
            <DocumentPage resource={resource} sourceVersion={sourceVersion} />
          ) : (
            <CatalogPage />
          )}
        </main>
      </div>
      <MobileNavigation
        key={page}
        page={page}
        open={mobile}
        onOpenChange={setMobile}
      />
      <DocsSearch open={search} onOpenChange={setSearch} />
    </>
  );
}
