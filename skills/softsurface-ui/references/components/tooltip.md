# Tooltip

Brief contextual information revealed on hover or keyboard focus and dismissed on trigger activation or Escape.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add tooltip button
```

## Local imports and exports

```tsx
import { Tooltip } from "./components/ui/components/tooltip/Tooltip";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { Tooltip } from "./components/ui/components/tooltip/Tooltip";
import { LuSettings } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Tooltip content="Project settings"><LuSettings /></Tooltip>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Tooltip } from "./components/ui/components/tooltip/Tooltip";
import { Button } from "./components/ui/components/button/Button";

export default function Example() {
  return (
    <>
      <Tooltip content="Project settings" side="bottom" align="start"><Button>Settings</Button></Tooltip>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer span

### Tooltip (TooltipProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| content | ReactNode | required |  |
| children | ReactNode | required |  |
| side | "top" \| "bottom" \| "left" \| "right" \| undefined | "top" |  |
| align | "start" \| "center" \| "end" \| undefined | "center" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| content | ReactNode | required |
| children | ReactNode | required |
| side | top \| bottom \| left \| right | top |
| align | start \| center \| end | center |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
