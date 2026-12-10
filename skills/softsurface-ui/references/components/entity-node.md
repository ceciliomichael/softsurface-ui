# Entity Node

Reusable native SVG node using the shared surface, shape and typography system.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add entity-node
```

## Local imports and exports

```tsx
import { EntityNode } from "./components/ui/components/diagram/nodes/UMLNodes";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { EntityNode } from "./components/ui/components/diagram/nodes/UMLNodes";
import { createTextMetrics } from "./components/ui/components/diagram/layout/textMetrics";

export default function Example() {
  return (
    <>
      <svg viewBox="0 0 232 122" width={232} role="img" aria-label="Entity Node">
        <EntityNode node={{"x":16,"y":16,"width":200,"height":90,"node":{"id":"entity-node","type":"entity","label":"ORDER","attributes":["UUID id PK","UUID customer_id FK"]}}} metrics={createTextMetrics(undefined, undefined, false)} />
      </svg>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: SVG group

### EntityNode (EntityNodeProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| node | PositionedNode | required |  |
| metrics | DiagramTextMetrics | required |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| node | PositionedNode | required |
| metrics | DiagramTextMetrics | required |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
