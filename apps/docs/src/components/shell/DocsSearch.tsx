"use client";
import {
  CommandPalette,
  type CommandItem,
} from "../../../../../packages/ui/src";
import { LuArrowUpRight } from "react-icons/lu";
import { searchEntries, destinationFor } from "../navigation";

const commands: CommandItem[] = searchEntries.map((item) => ({
  id: item.id,
  label: item.name,
  group:
    "group" in item
      ? String(item.group)
      : destinationFor(item.id) === "components"
        ? "Components"
        : "Documentation",
  keywords: [item.id],
  description:
    "description" in item && typeof item.description === "string"
      ? item.description
      : undefined,
  icon: <LuArrowUpRight />,
  onSelect: () => {
    location.hash = item.id;
  },
}));

export function DocsSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <CommandPalette
      title="Search documentation"
      searchLabel="Search all documentation"
      placeholder="Search components, guides and playgrounds…"
      shortcut="mod+k"
      open={open}
      onOpenChange={onOpenChange}
      emptyContent="No results. Try a component name or topic."
      items={commands}
    />
  );
}
