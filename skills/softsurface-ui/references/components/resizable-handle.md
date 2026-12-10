# ResizableHandle

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add resizable-handle
```

## Local imports and exports

```tsx
import { Resizable, ResizablePanel, ResizableHandle } from "./components/ui/components/resizable/Resizable";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### Resizable (ResizableProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" \| undefined | "horizontal" |  |
| keyboardStep | number \| undefined | 3 |  |
| value | number[] \| undefined | optional |  |
| defaultValue | number[] \| undefined | optional |  |
| onValueChange | ((value: number[]) => void) \| undefined | optional |  |

### ResizablePanel (ResizablePanelProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| defaultSize | number \| undefined | optional |  |
| minSize | number \| undefined | optional |  |
| maxSize | number \| undefined | optional |  |

### ResizableHandle (ResizableHandleProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| showGrip | boolean \| undefined | true |  |
| disabled | boolean \| undefined | false |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
