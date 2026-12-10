# DiagramMarkers

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram-markers
```

## Local imports and exports

```tsx
import { DiagramMarkers } from "./components/ui/components/diagram/edges/DiagramEdge";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### DiagramMarkers (DiagramMarkersProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| prefix | string | required |  |
| markerStrokeWidth | number \| undefined | defaultMarkerStroke |  |
| customStrokeWidth | number \| undefined | optional | Explicit custom relationship stroke, rather than the theme token. |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
