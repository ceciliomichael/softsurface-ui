# Popover

Reveal contextual content with configurable placement, controlled visibility, and outside-click or Escape dismissal.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add popover button
```

## Local imports and exports

```tsx
import { Popover } from "./components/ui/components/popover/Popover";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Popover } from "./components/ui/components/popover/Popover";
import { Button } from "./components/ui/components/button/Button";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Popover label="Project details" side="bottom" align="center" open={open} onOpenChange={setOpen}>
        <p>Production environment</p>
        <Button onClick={() => setOpen(false)}>Done</Button>
      </Popover>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Popover } from "./components/ui/components/popover/Popover";

export default function Example() {
  return (
    <>
      <Popover label="Details" panelWidth={320} triggerProps={{ variant: "outline" }}><p>A wider panel for additional content.</p></Popover>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer container (triggerProps styles the trigger)

### Popover (PopoverProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| children | ReactNode | required |  |
| triggerContent | ReactNode | optional |  |
| iconOnly | boolean \| undefined | false |  |
| triggerProps | Omit<ButtonProps, "children" \| "ref" \| "onClick"> \| undefined | optional |  |
| side | "top" \| "bottom" \| "left" \| "right" \| undefined | "bottom" |  |
| align | "start" \| "center" \| "end" \| undefined | "start" |  |
| disabled | boolean \| undefined | false |  |
| panelWidth | string \| number \| undefined | optional |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | false |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| children | ReactNode | required |
| triggerContent | ReactNode | label |
| triggerProps | Button props (excluding children/ref/onClick) | optional |
| open / defaultOpen | boolean | optional / false |
| onOpenChange | (open: boolean) => void | optional |
| side | top \| bottom \| left \| right | bottom |
| align | start \| center \| end | start |
| disabled | boolean | false |
| iconOnly | boolean (with icon content) | false |
| panelWidth | number \| string (CSS length) | 260px |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
