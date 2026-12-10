# Diagram Node

Reusable native SVG node using the shared surface, shape and typography system.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram-node
```

## Local imports and exports

```tsx
import { DiagramNode } from "./components/ui/components/diagram/nodes/DiagramNode";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { DiagramNode } from "./components/ui/components/diagram/nodes/DiagramNode";
import { createTextMetrics } from "./components/ui/components/diagram/layout/textMetrics";

export default function Example() {
  return (
    <>
      <svg viewBox="0 0 180 80" width={180} role="img" aria-label="Diagram Node">
        <DiagramNode node={{"x":16,"y":16,"width":148,"height":48,"node":{"id":"diagram-node","type":"process","label":"Shared node"}}} metrics={createTextMetrics(undefined, undefined, false)} />
      </svg>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: SVG group

### DiagramNode (DiagramNodeProps)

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
