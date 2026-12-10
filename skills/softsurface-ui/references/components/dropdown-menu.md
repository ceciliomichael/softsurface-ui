# Dropdown Menu

Expose a compact list of actions with keyboard navigation and destructive states.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add dropdown-menu
```

## Local imports and exports

```tsx
import { DropdownMenu } from "./components/ui/components/dropdown-menu/DropdownMenu";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { useState } from "react";
import { DropdownMenu } from "./components/ui/components/dropdown-menu/DropdownMenu";

export default function Example() {
  const [action, setAction] = useState("");
  return (
    <>
      <DropdownMenu label="Actions" items={[
        { id: "edit", label: "Edit", onSelect: () => setAction("Edit selected") },
        { id: "delete", label: "Delete", danger: true, onSelect: () => setAction("Delete selected") },
      ]} />
      <p role="status">{action}</p>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { DropdownMenu } from "./components/ui/components/dropdown-menu/DropdownMenu";

export default function Example() {
  return (
    <>
      <DropdownMenu label="Project actions" triggerProps={{ variant: "outline" }} items={[{id:"edit",label:"Edit",group:"Manage",onSelect:()=>{}},{id:"delete",label:"Delete",group:"Danger zone",separatorBefore:true,danger:true,onSelect:()=>{}}]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer container (triggerProps styles the trigger)

### DropdownMenu (DropdownMenuProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| items | (MenuItem \| MenuLinkItem)[] | required |  |
| disabled | boolean \| undefined | optional |  |
| triggerContent | ReactNode | optional |  |
| iconOnly | boolean \| undefined | false |  |
| triggerProps | Omit<ButtonProps, "children" \| "ref" \| "onClick"> \| undefined | optional |  |
| align | "start" \| "end" \| undefined | "start" |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | false |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| items | MenuItem[] | required |
| open / defaultOpen | boolean | false |
| onOpenChange | (open: boolean) => void | optional |
| triggerContent | ReactNode | label and chevron |
| triggerProps | Button props (excluding children/ref/onClick) | optional |
| iconOnly | boolean (with icon content) | false |
| align | start \| end | start |
| disabled | boolean | false |
| MenuLinkItem.href | string (navigation item instead of onSelect) | optional |
| MenuLinkItem.renderLink | (props: MenuLinkProps) => ReactNode | optional |
| MenuItem.group | string | optional |
| MenuItem.separatorBefore | boolean | false |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
