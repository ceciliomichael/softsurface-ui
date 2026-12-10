# Pagination

Navigate large result sets with bounded page controls and compact ellipses.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add pagination
```

## Local imports and exports

```tsx
import { Pagination } from "./components/ui/components/pagination/Pagination";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Pagination } from "./components/ui/components/pagination/Pagination";

export default function Example() {
  return (
    <>
      <Pagination defaultPage={1} totalPages={12} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Pagination } from "./components/ui/components/pagination/Pagination";

export default function Example() {
  return (
    <>
      <Pagination totalPages={12} defaultPage={3} variant="default" />
      <Pagination totalPages={12} defaultPage={3} variant="outline" />
      <Pagination totalPages={12} defaultPage={3} variant="ghost" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: nav

### Pagination (PaginationProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| page | number \| undefined | optional |  |
| defaultPage | number \| undefined | 1 |  |
| totalPages | number | required |  |
| onPageChange | ((page: number) => void) \| undefined | optional |  |
| variant | "ghost" \| "outline" \| "default" \| undefined | "default" |  |
| size | ControlSize \| undefined | "sm" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| page / defaultPage | number | 1 |
| totalPages | number | required |
| onPageChange | (page: number) => void | optional |
| variant | default \| outline \| ghost | default |
| size | sm \| md \| lg | sm |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
