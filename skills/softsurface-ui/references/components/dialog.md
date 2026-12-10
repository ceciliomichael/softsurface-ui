# Dialog

A native modal dialog with a focused surface, accessible title and keyboard dismissal.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add dialog button input
```

## Local imports and exports

```tsx
import { Dialog } from "./components/ui/components/dialog/Dialog";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { Dialog } from "./components/ui/components/dialog/Dialog";
import { Input } from "./components/ui/components/input/Input";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open example</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Create project"
        actions={<><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => setOpen(false)}>Create project</Button></>}
        actionsAlign="end">
        <Input aria-label="Name" />
      </Dialog>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { Dialog } from "./components/ui/components/dialog/Dialog";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open example</Button>
      <Dialog size="lg" title="Project details" open={open} onOpenChange={setOpen} actions={<Button onClick={()=>setOpen(false)}>Done</Button>}><p>Project information</p></Dialog>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native dialog

### Dialog (DialogProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string | required |  |
| description | string \| undefined | optional |  |
| children | ReactNode | optional |  |
| actions | ReactNode | optional |  |
| actionsAlign | "start" \| "center" \| "end" \| undefined | "end" |  |
| busy | boolean \| undefined | false |  |
| className | string \| undefined | optional |  |
| role | "dialog" \| "alertdialog" \| undefined | optional |  |
| hideClose | boolean \| undefined | false |  |
| closeOnBackdrop | boolean \| undefined | role !== "alertdialog" |  |
| size | "sm" \| "md" \| "lg" \| "xl" \| "full" \| undefined | "md" |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | false |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| open / defaultOpen | boolean | false |
| onOpenChange | (open: boolean) => void | optional |
| title | string | required |
| busy | boolean | false |
| actions | ReactNode | optional |
| actionsAlign | start \| center \| end | end |
| closeOnBackdrop | boolean | true |
| hideClose | boolean | false |
| description | string | optional |
| size | sm \| md \| lg \| xl \| full | md |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
