# Separator

A subtle standalone horizontal or vertical divider, semantic or decorative.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add separator
```

## Local imports and exports

```tsx
import { Separator } from "./components/ui/components/separator/Separator";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Separator } from "./components/ui/components/separator/Separator";

export default function Example() {
  return (
    <>
      <Separator />
      <Separator orientation="vertical" decorative />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Separator } from "./components/ui/components/separator/Separator";

export default function Example() {
  return (
    <>
      <Separator />
      <Separator variant="dashed" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### Separator (SeparatorProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" \| undefined | "horizontal" |  |
| decorative | boolean \| undefined | false |  |
| variant | "solid" \| "dashed" \| undefined | "solid" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| orientation | horizontal \| vertical | horizontal |
| decorative | boolean | false |
| className / style | native div attributes | optional |
| variant | solid \| dashed | solid |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
