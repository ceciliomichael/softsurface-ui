"use client";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { pathFor } from "../../content/routes";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarDrawer,
} from "../../../../../packages/ui/src";
import { LuGrid2X2 } from "react-icons/lu";
import {
  componentEntries,
  foundations,
  groups,
  playgrounds,
  sidebarSectionFor,
} from "../navigation";
import s from "./DocsShell.module.css";

function Navigation(props: {
  page: string;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const section = sidebarSectionFor(props.page);
  return <SectionNavigation key={section} {...props} section={section} />;
}

function SectionNavigation({
  page,
  mobile = false,
  section,
  onNavigate,
}: {
  page: string;
  mobile?: boolean;
  section: ReturnType<typeof sidebarSectionFor>;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const storageKey = "softsurface-navigation-" + section;
  const scrollKey = storageKey + (mobile ? "-mobile-scroll" : "-scroll");
  const isComponents = section === "components";
  const isDocs = section === "docs";
  const nav = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const activeGroup = componentEntries.find((item) => item.id === page)?.group;
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "{}");
      setExpanded(activeGroup ? { ...saved, [activeGroup]: true } : saved);
      const scroll = Number(sessionStorage.getItem(scrollKey) ?? 0);
      if (nav.current) nav.current.scrollTop = scroll;
    } catch {}
  }, [storageKey]);
  useEffect(() => {
    if (activeGroup) setExpanded((old) => ({ ...old, [activeGroup]: true }));
    // Only scroll the navigation itself, never the article. Allow a reopened
    // category to finish its layout before measuring the active link.
    const timer = window.setTimeout(() => {
      const container = nav.current;
      const active = container?.querySelector<HTMLElement>(
        'a[data-doc-page][aria-current="page"]',
      );
      if (!container || !active || !container.clientHeight) return;
      const outer = container.getBoundingClientRect();
      const inner = active.getBoundingClientRect();
      const inset = 8;
      if (inner.top < outer.top + inset) {
        container.scrollTop += inner.top - outer.top - inset;
      } else if (inner.bottom > outer.bottom - inset) {
        container.scrollTop += inner.bottom - outer.bottom + inset;
      }
    }, 220);
    return () => window.clearTimeout(timer);
  }, [page, activeGroup]);
  function toggleGroup(group: string, open: boolean) {
    const next = { ...expanded, [group]: open };
    setExpanded(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  }
  function navigate(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    onNavigate?.();
    router.push(pathFor(id));
  }
  const link = (
    id: string,
    name: string,
    icon?: React.ReactNode,
    component = false,
  ) => (
    <SidebarItem
      key={id}
      href={pathFor(id)}
      data-doc-page={id}
      data-doc-component={component ? "" : undefined}
      active={page === id}
      icon={icon}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => navigate(event, id)}
    >
      {name}
    </SidebarItem>
  );
  return (
    <SidebarContent
      ref={nav}
      className={s.navigation}
      aria-label={
        isComponents
          ? "Component navigation"
          : isDocs
            ? "Documentation"
            : "Site navigation"
      }
      data-nav-section={section}
      onScroll={(event) => {
        try {
          sessionStorage.setItem(
            scrollKey,
            String(event.currentTarget.scrollTop),
          );
        } catch {}
      }}
    >
      {mobile && (
        <SidebarGroup label="Explore" dividerAfter>
          {link("introduction", "Overview")}
          {!isDocs && link("docs-introduction", "Docs")}
          {!isComponents && link("components", "Components")}
          {section !== "playground" && link("playground", "Playground")}
        </SidebarGroup>
      )}
      {section === "playground" && mobile && (
        <SidebarGroup label="Playground">
          {playgrounds.map((item) => link(item.id, item.name))}
        </SidebarGroup>
      )}
      {isDocs &&
        [...new Set(foundations.map((item) => item.group))].map((group) => (
          <SidebarGroup key={group} label={group} className={s.guideGroup}>
            {foundations
              .filter((item) => item.group === group)
              .map((item) => link(item.id, item.name))}
          </SidebarGroup>
        ))}
      {isComponents && (
        <SidebarGroup className={s.catalogGroup}>
          {link("components", "Component catalog", <LuGrid2X2 />)}
        </SidebarGroup>
      )}
      {isComponents &&
        groups.map((group) => {
          const items = componentEntries.filter((item) => item.group === group);
          if (!items.length) return null;
          return (
            <SidebarGroup
              key={group}
              label={group === "Diagram" ? "Diagrams" : group}
              className={s.componentGroup}
              collapsible
              open={expanded[group] ?? true}
              onOpenChange={(next) => toggleGroup(group, next)}
            >
              {items.map((item) => link(item.id, item.name, undefined, true))}
            </SidebarGroup>
          );
        })}
    </SidebarContent>
  );
}
export function DocsSidebar({ page }: { page: string }) {
  return (
    <Sidebar
      className={"sidebar " + s.sidebar}
      label={
        sidebarSectionFor(page) === "components"
          ? "Components sidebar"
          : "Documentation sidebar"
      }
      width="100%"
      padding={16}
      size="sm"
      itemGap={4}
      collapsible="none"
      border={false}
    >
      <Navigation page={page} />
    </Sidebar>
  );
}
export function MobileNavigation({
  page,
  open,
  onOpenChange,
}: {
  page: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const drawer = useRef<HTMLDialogElement>(null);
  function closeBeforeNavigation() {
    // Close the native modal before Next can cache the outgoing route.
    drawer.current?.close();
    onOpenChange(false);
  }
  return (
    <SidebarDrawer
      ref={drawer}
      title="Navigation"
      side="left"
      open={open}
      onOpenChange={onOpenChange}
      sidebarProps={{ padding: 16, width: 300, size: "sm", itemGap: 4 }}
    >
      <Navigation page={page} mobile onNavigate={closeBeforeNavigation} />
    </SidebarDrawer>
  );
}
