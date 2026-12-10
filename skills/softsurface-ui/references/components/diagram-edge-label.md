# DiagramEdgeLabel

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram-edge-label
```

## Local imports and exports

```tsx
import { DiagramEdgeLabel } from "./components/ui/components/diagram/edges/DiagramEdgeLabel";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### DiagramEdgeLabel (DiagramEdgeLabelProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| edge | PositionedEdge | required |  |
| metrics | DiagramTextMetrics | required |  |
| plain | boolean \| undefined | false |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
