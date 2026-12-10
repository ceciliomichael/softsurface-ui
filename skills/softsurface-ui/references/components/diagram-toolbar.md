# DiagramToolbar

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram-toolbar
```

## Local imports and exports

```tsx
import { DiagramToolbar } from "./components/ui/components/diagram/DiagramToolbar";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### DiagramToolbar (DiagramToolbarProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| zoom | number | required |  |
| onZoomChange | (zoom: number) => void | required |  |
| onFit | () => void | required |  |
| onExport | () => void \| Promise<void> | required |  |
| onSave | (() => void \| Promise<void>) \| undefined | optional |  |
| onClose | (() => void) \| undefined | optional |  |
| onExpand | (() => void) \| undefined | optional |  |
| onSource | (() => void) \| undefined | optional |  |
| showingSource | boolean \| undefined | optional |  |
| disabled | boolean \| undefined | optional |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
