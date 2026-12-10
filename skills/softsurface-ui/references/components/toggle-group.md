# Toggle Group

Group pressable options with single or multiple selection.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add toggle-group
```

## Local imports and exports

```tsx
import { ToggleGroup } from "./components/ui/components/toggle-group/ToggleGroup";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { ToggleGroup } from "./components/ui/components/toggle-group/ToggleGroup";
import { LuBold, LuItalic, LuUnderline } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <ToggleGroup label="Formatting" iconOnly type="multiple"
        defaultValue={["bold"]} items={[
          { value: "bold", label: "Bold", icon: <LuBold aria-hidden="true" /> },
          { value: "italic", label: "Italic", icon: <LuItalic aria-hidden="true" /> },
          { value: "underline", label: "Underline", icon: <LuUnderline aria-hidden="true" /> },
        ]} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { ToggleGroup } from "./components/ui/components/toggle-group/ToggleGroup";
import { LuBold, LuItalic } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <ToggleGroup label="Formatting" type="multiple" variant="solid" iconPosition="top" defaultValue={["bold"]} items={[{value:"bold",label:"Bold",icon:<LuBold />},{value:"italic",label:"Italic",icon:<LuItalic />}]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: group container

### ToggleGroup (ToggleGroupProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| items | ToggleGroupItem[] | required |  |
| disabled | boolean \| undefined | optional |  |
| orientation | "horizontal" \| "vertical" \| undefined | optional |  |
| size | ControlSize \| undefined | optional |  |
| iconOnly | boolean \| undefined | optional |  |
| variant | "ghost" \| "outline" \| "solid" \| undefined | optional |  |
| iconPosition | "start" \| "end" \| "top" \| "bottom" \| undefined | optional |  |
| type | "single" \| undefined \| "multiple" | conditional |  |
| value | string \| null \| undefined \| string[] \| undefined | optional |  |
| defaultValue | string \| null \| undefined \| string[] \| undefined | optional |  |
| onValueChange | ((value: string \| null) => void) \| undefined \| ((value: string[]) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| items | ToggleGroupItem[] | required |
| type | single \| multiple | single |
| value / defaultValue | string \| null (single), string[] (multiple) | optional |
| onValueChange | matching value callback | optional |
| orientation | horizontal \| vertical | horizontal |
| variant | ghost \| outline \| solid | ghost |
| size | sm \| md \| lg | md |
| iconOnly / disabled | boolean | false |
| iconPosition | start \| end \| top \| bottom | start |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
