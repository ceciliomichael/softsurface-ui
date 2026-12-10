# DiagramEdge

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram-edge
```

## Local imports and exports

```tsx
import { DiagramEdge } from "./components/ui/components/diagram/edges/DiagramEdge";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### DiagramEdge (DiagramEdgeProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| edge | PositionedEdge | required |  |
| markerPrefix | string | required |  |
| markerStrokeWidth | number \| undefined | defaultMarkerStroke |  |
| startInset | number \| undefined | 0 | Paint clearance outside the geometric start/end outline, in SVG units. |
| endInset | number \| undefined | 0 |  |
| squareBends | boolean \| undefined | false | Use sharp orthogonal corners rather than rounded bends. |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
