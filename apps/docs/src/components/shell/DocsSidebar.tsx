"use client";
import { useState } from "react";
import { Input, Drawer } from "../../../../../packages/ui/src";
import { LuSearch, LuChevronDown } from "react-icons/lu";
import {
  componentEntries,
  destinations,
  destinationFor,
  foundations,
  groups,
  playgrounds,
} from "../navigation";
import s from "./DocsShell.module.css";

function Navigation({
  page,
  onNavigate,
  mobile = false,
}: {
  page: string;
  onNavigate?: () => void;
  mobile?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const destination = destinationFor(page);
  const activeGroup = componentEntries.find((item) => item.id === page)?.group;
  const matches = (name: string) =>
    name.toLowerCase().includes(query.trim().toLowerCase());
  const link = (id: string, name: string) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={page === id ? "page" : undefined}
      onClick={onNavigate}
    >
      {name}
    </a>
  );
  return (
    <nav className={s.nav} aria-label="Documentation">
      {mobile && (
        <div className={s.mobileDestinations}>
          {destinations.map((item) => link(item.id, item.name))}
        </div>
      )}
      {destination === "installation" && (
        <>
          <h3>Getting started</h3>
          {foundations.map((item) => link(item.id, item.name))}
        </>
      )}
      {destination === "components" && (
        <>
          {link("components", "All components")}
          <Input
            aria-label="Find component"
            placeholder="Find component..."
            leadingIcon={<LuSearch />}
            value={query}
            onValueChange={setQuery}
          />
          {groups.map((group) => {
            const items = componentEntries.filter(
              (item) => item.group === group && matches(item.name),
            );
            if (!items.length) return null;
            const open =
              !!query ||
              (expanded[group] ??
                (group === activeGroup ||
                  (!activeGroup && group === "Actions")));
            return (
              <div className={s.navGroup} key={group}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() =>
                      setExpanded((old) => ({ ...old, [group]: !open }))
                    }
                  >
                    {group}
                    <span>
                      {items.length}
                      <LuChevronDown className={open ? s.chevronOpen : ""} />
                    </span>
                  </button>
                </h3>
                <div hidden={!open}>
                  {items.map((item) => link(item.id, item.name))}
                </div>
              </div>
            );
          })}
          {!componentEntries.some((item) => matches(item.name)) && (
            <p className="search-empty" role="status">
              No matching components.
            </p>
          )}
        </>
      )}
      {destination === "playground" && (
        <>
          <h3>Workspaces</h3>
          {playgrounds.map((item) => link(item.id, item.name))}
        </>
      )}
      {destination === "introduction" && mobile && (
        <>
          <h3>Explore</h3>
          {foundations.map((item) => link(item.id, item.name))}
          {playgrounds.map((item) => link(item.id, item.name))}
        </>
      )}
    </nav>
  );
}
export function DocsSidebar({ page }: { page: string }) {
  return (
    <aside className={"sidebar " + s.sidebar}>
      <Navigation key={page} page={page} />
    </aside>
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
  return (
    <Drawer
      title="Navigation"
      side="left"
      open={open}
      onOpenChange={onOpenChange}
    >
      <Navigation
        key={page}
        page={page}
        mobile
        onNavigate={() => onOpenChange(false)}
      />
    </Drawer>
  );
}
