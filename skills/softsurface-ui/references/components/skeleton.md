# Skeleton

Reserve content space while data loads, with reduced-motion support.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add skeleton
```

## Local imports and exports

```tsx
import { Skeleton } from "./components/ui/components/skeleton/Skeleton";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Skeleton } from "./components/ui/components/skeleton/Skeleton";

export default function Example() {
  return (
    <>
      <Skeleton style={{ width: "60%", height: 20 }} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Skeleton } from "./components/ui/components/skeleton/Skeleton";

export default function Example() {
  return (
    <>
      <Skeleton shape="circle" />
      <Skeleton shape="rectangle" style={{height:60}} />
      <Skeleton shape="text" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### Skeleton (SkeletonProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| shape | "circle" \| "text" \| "rectangle" \| undefined | "rectangle" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| className | string | optional |
| style | CSSProperties | optional |
| shape | rectangle \| circle \| text | rectangle |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
