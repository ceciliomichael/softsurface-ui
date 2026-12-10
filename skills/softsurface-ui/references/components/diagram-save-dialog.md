# DiagramSaveDialog

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram-save-dialog
```

## Local imports and exports

```tsx
import { DiagramSaveDialog } from "./components/ui/components/diagram/DiagramSaveDialog";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### DiagramSaveDialog (DiagramSaveDialogProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| filename | string \| null | required |  |
| onClose | () => void | required |  |
| onSave | (filename: string) => Promise<void> | required |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
