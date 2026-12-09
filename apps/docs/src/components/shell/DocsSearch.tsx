"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  CommandPalette,
  type CommandItem,
} from "../../../../../packages/ui/src";
import { LuArrowUpRight } from "react-icons/lu";
import { searchEntries } from "../navigation";

export function DocsSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const commands = useMemo<CommandItem[]>(
    () =>
      searchEntries.map((item) => ({
        id: item.id,
        label: item.name,
        group: item.group,
        keywords: item.keywords,
        description: item.description || undefined,
        icon: <LuArrowUpRight />,
        onSelect: () => router.push(item.path),
      })),
    [router],
  );
  return (
    <CommandPalette
      title="Search documentation"
      searchLabel="Search all documentation"
      placeholder="Search guides, props, components and skills…"
      shortcut="mod+k"
      open={open}
      onOpenChange={onOpenChange}
      emptyContent="No results. Try a property, component or topic."
      items={commands}
      filter="substring"
    />
  );
}
