# Toast

Show a dismissible notification without interrupting the current task.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add toast button
```

## Local imports and exports

```tsx
import { Toast } from "./components/ui/components/toast/Toast";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { Toast } from "./components/ui/components/toast/Toast";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open example</Button>
      <Toast open={open} onOpenChange={setOpen} title="Changes saved" />
    </>
  );
}
```

## Variants and customization

A title-only toast stays compact. Descriptions and icons are optional; all content remains vertically balanced as the notification grows.

```tsx
"use client";

import { useState } from "react";
import { Button } from "./components/ui/components/button/Button";
import { Toast } from "./components/ui/components/toast/Toast";
import { LuCheck } from "react-icons/lu";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open example</Button>
      <Toast title="Changes saved" description="Your settings have been updated." tone="success" variant="soft" icon={<LuCheck />} open={open} onOpenChange={setOpen} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: live region

### Toast (ToastProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string | required |  |
| description | string \| undefined | optional |  |
| dismissLabel | string \| undefined | "Dismiss notification" |  |
| duration | number \| undefined | 0 |  |
| tone | Tone \| undefined | "neutral" |  |
| variant | "outline" \| "default" \| "soft" \| undefined | "default" |  |
| icon | ReactNode | optional |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | false |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| open / defaultOpen | boolean | false |
| title | string | required |
| description | string | optional |
| onOpenChange | (open: boolean) => void | optional |
| duration | number (milliseconds; 0 keeps it visible) | 0 |
| dismissLabel | string | Dismiss notification |
| variant | default \| soft \| outline | default |
| tone | neutral \| success \| warning \| danger | neutral |
| icon | ReactNode (decorative) | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
