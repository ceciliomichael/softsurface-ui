"use client";
import { useState } from "react";
import {
  Input,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarDrawer,
} from "../../../../../packages/ui/src";
import { LuSearch } from "react-icons/lu";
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
  mobile = false,
}: {
  page: string;
  mobile?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const destination = destinationFor(page);
  const activeGroup = componentEntries.find((item) => item.id === page)?.group;
  const matches = (name: string) =>
    name.toLowerCase().includes(query.trim().toLowerCase());
  const link = (id: string, name: string) => (
    <SidebarItem key={id} href={"#" + id} active={page === id}>
      {name}
    </SidebarItem>
  );
  return (
    <SidebarContent aria-label="Documentation">
      {mobile && (
        <SidebarGroup dividerAfter>
          {destinations.map((item) => link(item.id, item.name))}
        </SidebarGroup>
      )}
      {destination === "installation" && (
        <SidebarGroup label="Getting started">
          {foundations.map((item) => link(item.id, item.name))}
        </SidebarGroup>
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
              <SidebarGroup
                key={group}
                label={group}
                trailing={items.length}
                collapsible
                open={open}
                onOpenChange={(next) =>
                  setExpanded((old) => ({ ...old, [group]: next }))
                }
              >
                {items.map((item) => link(item.id, item.name))}
              </SidebarGroup>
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
        <SidebarGroup label="Workspaces">
          {playgrounds.map((item) => link(item.id, item.name))}
        </SidebarGroup>
      )}
      {destination === "introduction" && mobile && (
        <SidebarGroup label="Explore">
          {foundations.map((item) => link(item.id, item.name))}
          {playgrounds.map((item) => link(item.id, item.name))}
        </SidebarGroup>
      )}
    </SidebarContent>
  );
}
export function DocsSidebar({ page }: { page: string }) {
  return (
    <Sidebar
      className={"sidebar " + s.sidebar}
      label="Documentation sidebar"
      width="100%"
      padding={14}
      collapsible="none"
    >
      <Navigation key={page} page={page} />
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
  return (
    <SidebarDrawer
      title="Navigation"
      side="left"
      open={open}
      onOpenChange={onOpenChange}
      sidebarProps={{ padding: 14, width: 320 }}
    >
      <Navigation key={page} page={page} mobile />
    </SidebarDrawer>
  );
}
