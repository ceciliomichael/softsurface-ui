# Badge

Small semantic indicators for status and metadata.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add badge
```

## Local imports and exports

```tsx
import { Badge } from "./components/ui/components/badge/Badge";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { Badge } from "./components/ui/components/badge/Badge";

export default function Example() {
  return (
    <>
      <Badge tone="success">Healthy</Badge>
      <Badge tone="warning">Pending</Badge>
      <Badge tone="danger">Failed</Badge>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Badge } from "./components/ui/components/badge/Badge";
import { LuCheck } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Badge variant="soft" tone="success" leadingIcon={<LuCheck />}>Healthy</Badge>
      <Badge variant="solid" tone="success" leadingIcon={<LuCheck />}>Healthy</Badge>
      <Badge variant="outline" tone="success" leadingIcon={<LuCheck />}>Healthy</Badge>
      <Badge variant="ghost" tone="success" leadingIcon={<LuCheck />}>Healthy</Badge>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: span

### Badge (BadgeProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| tone | Tone \| undefined | "neutral" |  |
| variant | "ghost" \| "outline" \| "soft" \| "solid" \| undefined | "soft" |  |
| leadingIcon | ReactNode | optional |  |
| trailingIcon | ReactNode | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| tone | neutral \| success \| warning \| danger | neutral |
| variant | soft \| solid \| outline \| ghost | soft |
| leadingIcon / trailingIcon | ReactNode (decorative) | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
