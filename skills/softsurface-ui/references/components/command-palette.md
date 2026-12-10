# Command Palette

Search and execute grouped commands with ranked fuzzy matching, icons, keyboard navigation and a responsive modal. Global opening shortcuts are opt-in.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add command-palette button
```

## Local imports and exports

```tsx
import { CommandPalette } from "./components/ui/components/command-palette/CommandPalette";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { CommandPalette } from "./components/ui/components/command-palette/CommandPalette";
import { LuFolderPlus, LuSettings } from "react-icons/lu";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [action, setAction] = useState("");
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open command palette</Button>
      <CommandPalette open={open} onOpenChange={setOpen} shortcut="mod+k" items={[
        { id: "new", label: "Create project", group: "Actions", keywords: ["new", "workspace"], icon: <LuFolderPlus />, shortcut: ["Ctrl", "N"], onSelect: () => setAction("Create project") },
        { id: "settings", label: "Settings", group: "Preferences", icon: <LuSettings />, onSelect: () => setAction("Settings") },
      ]} />
      <p role="status">{action}</p>
    </>
  );
}
```

## Variants and customization

Use external filtering with caller-provided items for remote search. A controlled query remains caller-owned when the palette closes. Command shortcut badges are display-only.

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { CommandPalette } from "./components/ui/components/command-palette/CommandPalette";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [action, setAction] = useState("");
  const [query, setQuery] = useState("");
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open command palette</Button>
      <CommandPalette open={open} onOpenChange={setOpen} value={query} onValueChange={setQuery} filter="substring" size="sm" closeOnSelect={false} emptyContent="No matching actions." items={[{ id: "theme", label: "Toggle theme", keywords: ["dark", "light"], onSelect: () => setAction("Theme selected") }]} />
      <p role="status">{action}</p>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native dialog

### CommandPalette (CommandPaletteProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| items | readonly CommandItem[] | required |  |
| title | string \| undefined | "Command palette" |  |
| searchLabel | string \| undefined | "Search commands" |  |
| placeholder | string \| undefined | "Type a command or search…" |  |
| shortcut | string \| undefined | optional |  |
| filter | CommandFilter \| undefined | "fuzzy" |  |
| loading | boolean \| undefined | false |  |
| emptyContent | ReactNode | "No commands found." |  |
| showFooter | boolean \| undefined | true |  |
| size | "sm" \| "md" \| "lg" \| undefined | "lg" |  |
| closeOnSelect | boolean \| undefined | true |  |
| className | string \| undefined | optional |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | false |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |
| closeOnBackdrop | boolean \| undefined | optional |  |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | "" |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| items | readonly CommandItem[] | required |
| title / searchLabel | string | Command palette / Search commands |
| placeholder | string | Type a command or search… |
| shortcut | string (e.g. mod+k) | optional |
| filter | fuzzy \| substring \| external | fuzzy |
| loading | boolean | false |
| emptyContent | ReactNode | No commands found. |
| showFooter / closeOnSelect | boolean | true |
| size | sm \| md \| lg | lg |
| open / defaultOpen | boolean | false |
| onOpenChange | (open: boolean) => void | optional |
| value / defaultValue | string | "" |
| onValueChange | (query: string) => void | optional |
| closeOnBackdrop | boolean | true |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
