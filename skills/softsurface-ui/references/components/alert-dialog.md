# Alert Dialog

Require explicit confirmation for an important or destructive action.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add alert-dialog button
```

## Local imports and exports

```tsx
import { AlertDialog } from "./components/ui/components/alert-dialog/AlertDialog";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { AlertDialog } from "./components/ui/components/alert-dialog/AlertDialog";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open example</Button>
      <AlertDialog title="Delete project?" description="This cannot be undone."
        open={open} onOpenChange={setOpen}
        onConfirm={() => setOpen(false)} confirmLabel="Delete project" />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { AlertDialog } from "./components/ui/components/alert-dialog/AlertDialog";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open example</Button>
      <AlertDialog title="Confirm action" description="Review your changes." size="sm" confirmTone="neutral" open={open} onOpenChange={setOpen} onConfirm={()=>setOpen(false)} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native dialog

### AlertDialog (AlertDialogProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| description | string | required |  |
| onConfirm | () => void | required |  |
| confirmLabel | string \| undefined | "Confirm" |  |
| cancelLabel | string \| undefined | "Cancel" |  |
| confirmTone | "neutral" \| "danger" \| undefined | "danger" |  |
| children | ReactNode | optional |  |
| size | "sm" \| "md" \| "lg" \| "xl" \| "full" \| undefined | optional |  |
| className | string \| undefined | optional |  |
| title | string | required |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | false |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |
| actionsAlign | "start" \| "center" \| "end" \| undefined | optional |  |
| busy | boolean \| undefined | false |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| open / defaultOpen | boolean | false |
| onOpenChange | (open: boolean) => void | optional |
| onConfirm | () => void | required |
| title / description | string | required |
| confirmLabel | string | Confirm |
| busy | boolean | false |
| cancelLabel | string | Cancel |
| size | sm \| md \| lg \| xl \| full | md |
| confirmTone | neutral \| danger | danger |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
