# DiagramText

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram-text
```

## Local imports and exports

```tsx
import { DiagramText } from "./components/ui/components/diagram/nodes/DiagramNode";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### DiagramText (DiagramTextProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| lines | readonly string[] | required |  |
| centerX | number | required |  |
| centerY | number | required |  |
| metrics | DiagramTextMetrics | required |  |
| weight | number \| undefined | 400 |  |
| align | "start" \| "end" \| "middle" \| undefined | "middle" |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
