# Resizable

Resize adjacent panels using a draggable divider with keyboard controls and sizing constraints.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add resizable resizable-panel resizable-handle
```

## Local imports and exports

```tsx
import { Resizable, ResizablePanel, ResizableHandle } from "./components/ui/components/resizable/Resizable";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Resizable } from "./components/ui/components/resizable/Resizable";
import { ResizablePanel } from "./components/ui/components/resizable/Resizable";
import { ResizableHandle } from "./components/ui/components/resizable/Resizable";

export default function Example() {
  return (
    <>
      <Resizable style={{width:"100%",height:160}}><ResizablePanel defaultSize={40} minSize={20} style={{padding:12}}>Editor</ResizablePanel><ResizableHandle aria-label="Resize editor and preview" /><ResizablePanel defaultSize={60} minSize={30} style={{padding:12}}>Preview</ResizablePanel></Resizable>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Resizable } from "./components/ui/components/resizable/Resizable";
import { ResizablePanel } from "./components/ui/components/resizable/Resizable";
import { ResizableHandle } from "./components/ui/components/resizable/Resizable";

export default function Example() {
  return (
    <>
      <Resizable orientation="vertical" style={{height:200}}><ResizablePanel defaultSize={35} minSize={20}>Top</ResizablePanel><ResizableHandle showGrip={false} aria-label="Resize top and bottom" /><ResizablePanel minSize={20}>Bottom</ResizablePanel></Resizable>
    </>
  );
}
```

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

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| orientation | horizontal \| vertical | horizontal |
| value / defaultValue | number[] (percentages) | panel defaults |
| onValueChange | (sizes: number[]) => void | optional |
| keyboardStep | number (percentage points) | 3 |
| ResizablePanel.defaultSize | number | equal remaining share |
| ResizablePanel.minSize / maxSize | number | 0 / 100 |
| ResizableHandle.showGrip | boolean | true |
| ResizableHandle.disabled | boolean | false |
| className / style / ref | native div attributes | optional |
| showGrip | boolean (handle) | true |
| --ss-resizebar-size | CSS length | 8px |
| --ss-resizebar-grip-thickness / length | CSS length | 2px / 32px |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
