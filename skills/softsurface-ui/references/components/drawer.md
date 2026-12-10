# Drawer

Slide a modal panel in from either side. Dismiss with the backdrop, Escape, or your own actions.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add drawer button
```

## Local imports and exports

```tsx
import { Drawer } from "./components/ui/components/drawer/Drawer";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { Drawer } from "./components/ui/components/drawer/Drawer";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open example</Button>
      <Drawer title="Settings" open={open} onOpenChange={setOpen}
        actions={<Button onClick={() => setOpen(false)}>Cancel</Button>}>
        <p>Settings content</p>
      </Drawer>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { Drawer } from "./components/ui/components/drawer/Drawer";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open example</Button>
      <Drawer size="lg" side="bottom" title="Settings" open={open} onOpenChange={setOpen} actions={<Button onClick={()=>setOpen(false)}>Done</Button>}><p>Settings content</p></Drawer>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native dialog

### Drawer (DrawerProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| side | "top" \| "bottom" \| "left" \| "right" \| undefined | "right" |  |
| children | ReactNode | optional |  |
| description | string \| undefined | optional |  |
| size | "sm" \| "md" \| "lg" \| "xl" \| "full" \| undefined | optional |  |
| className | string \| undefined | optional |  |
| title | string | required |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | optional |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |
| actions | ReactNode | optional |  |
| actionsAlign | "start" \| "center" \| "end" \| undefined | optional |  |
| busy | boolean \| undefined | optional |  |
| closeOnBackdrop | boolean \| undefined | true |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| open / defaultOpen | boolean | false |
| onOpenChange | (open: boolean) => void | optional |
| title | string | required |
| children | ReactNode | required |
| side | left \| right \| top \| bottom | right |
| actions | ReactNode | optional |
| actionsAlign | start \| center \| end | end |
| busy | boolean | false |
| description | string | optional |
| closeOnBackdrop | boolean | true |
| size | sm \| md \| lg \| xl \| full | md |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
