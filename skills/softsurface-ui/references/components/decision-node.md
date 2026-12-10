# Decision Node

Reusable native SVG node using the shared surface, shape and typography system.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add decision-node
```

## Local imports and exports

```tsx
import { DecisionNode } from "./components/ui/components/diagram/nodes/FlowchartNodes";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { DecisionNode } from "./components/ui/components/diagram/nodes/FlowchartNodes";
import { createTextMetrics } from "./components/ui/components/diagram/layout/textMetrics";

export default function Example() {
  return (
    <>
      <svg viewBox="0 0 192 118" width={192} role="img" aria-label="Decision Node">
        <DecisionNode node={{"x":16,"y":16,"width":160,"height":86,"node":{"id":"decision-node","type":"decision","label":"Is valid?"}}} metrics={createTextMetrics(undefined, undefined, false)} />
      </svg>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: SVG group

### DecisionNode (DecisionNodeProps)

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
