# DiagramPreview

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram-preview
```

## Local imports and exports

```tsx
import { DiagramPreview } from "./components/ui/components/diagram/Diagram";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### DiagramPreview (DiagramPreviewProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | optional |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional | Override the suggested PNG filename; the callback runs when Save image opens. |
| chartOptions | { kind: "xy" \| "pie" \| "gantt" \| ExtendedChartKind; palette?: readonly string[]; taskColors?: DiagramData["taskColors"]; } \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| DiagramData | conditional |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
