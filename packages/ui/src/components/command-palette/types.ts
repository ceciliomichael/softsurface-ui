import type { ReactNode } from "react";
import type { DialogProps } from "../dialog/Dialog";
import type { ValueState } from "../../utilities/types";

export interface CommandItem {
  /** Unique, stable identifier within the palette. */
  id: string;
  label: string;
  description?: string;
  group?: string;
  icon?: ReactNode;
  keywords?: readonly string[];
  /** Display only; does not register an action shortcut. */
  shortcut?: readonly string[];
  disabled?: boolean;
  onSelect: () => void;
}

export type CommandFilter = "fuzzy" | "substring" | "external";

export interface CommandPaletteProps
  extends Omit<
      DialogProps,
      | "title"
      | "description"
      | "children"
      | "actions"
      | "actionsAlign"
      | "busy"
      | "role"
      | "hideClose"
      | "size"
    >,
    ValueState<string> {
  items: readonly CommandItem[];
  title?: string;
  searchLabel?: string;
  placeholder?: string;
  shortcut?: string;
  filter?: CommandFilter;
  loading?: boolean;
  emptyContent?: ReactNode;
  showFooter?: boolean;
  size?: "sm" | "md" | "lg";
  closeOnSelect?: boolean;
}
