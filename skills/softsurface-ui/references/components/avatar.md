# Avatar

Display an identity with an optional image and a fallback to initials.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add avatar
```

## Local imports and exports

```tsx
import { Avatar } from "./components/ui/components/avatar/Avatar";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Avatar } from "./components/ui/components/avatar/Avatar";

export default function Example() {
  return (
    <>
      <Avatar name="Alex Morgan" size="lg" />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Avatar } from "./components/ui/components/avatar/Avatar";

export default function Example() {
  return (
    <>
      <Avatar name="Alex Morgan" shape="circle" />
      <Avatar name="Alex Morgan" shape="rounded" />
      <Avatar name="Alex Morgan" shape="square" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: span

### Avatar (AvatarProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| name | string | required |  |
| src | string \| undefined | optional |  |
| size | ControlSize \| undefined | "md" |  |
| shape | "circle" \| "rounded" \| "square" \| undefined | "circle" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| name | string | required |
| src | string | optional |
| size | sm \| md \| lg | md |
| shape | circle \| rounded \| square | circle |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
