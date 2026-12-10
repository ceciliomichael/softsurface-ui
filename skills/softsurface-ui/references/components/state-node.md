# State Node

Reusable native SVG node using the shared surface, shape and typography system.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add state-node
```

## Local imports and exports

```tsx
import { StateNode } from "./components/ui/components/diagram/nodes/UMLNodes";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { StateNode } from "./components/ui/components/diagram/nodes/UMLNodes";
import { createTextMetrics } from "./components/ui/components/diagram/layout/textMetrics";

export default function Example() {
  return (
    <>
      <svg viewBox="0 0 172 80" width={172} role="img" aria-label="State Node">
        <StateNode node={{"x":16,"y":16,"width":140,"height":48,"node":{"id":"state-node","type":"state","label":"Processing"}}} metrics={createTextMetrics(undefined, undefined, false)} />
      </svg>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: SVG group

### StateNode (StateNodeProps)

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
