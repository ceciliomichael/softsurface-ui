# Toggle

A pressable button for an independent on/off action.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add toggle
```

## Local imports and exports

```tsx
import { Toggle } from "./components/ui/components/toggle/Toggle";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { Toggle } from "./components/ui/components/toggle/Toggle";
import { LuBold } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Toggle label="Bold" iconOnly defaultPressed variant="outline"><LuBold aria-hidden="true" /></Toggle>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Toggle } from "./components/ui/components/toggle/Toggle";
import { LuBold } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Toggle variant="ghost" defaultPressed leadingIcon={<LuBold />}>Bold</Toggle>
      <Toggle variant="outline" defaultPressed leadingIcon={<LuBold />}>Bold</Toggle>
      <Toggle variant="solid" defaultPressed leadingIcon={<LuBold />}>Bold</Toggle>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: button

### Toggle (ToggleProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| pressed | boolean \| undefined | optional |  |
| defaultPressed | boolean \| undefined | false |  |
| onPressedChange | ((pressed: boolean) => void) \| undefined | optional |  |
| label | string \| undefined | optional |  |
| iconOnly | boolean \| undefined | false |  |
| variant | "ghost" \| "outline" \| "solid" \| undefined | "ghost" |  |
| iconPosition | "start" \| "end" \| "top" \| "bottom" \| undefined | "start" |  |
| leadingIcon | ReactNode | optional |  |
| trailingIcon | ReactNode | optional |  |
| description | ReactNode | optional |  |
| align | "start" \| "center" \| "end" \| undefined | optional |  |
| wrap | boolean \| undefined | optional |  |
| size | ControlSize \| undefined | optional |  |
| ref | Ref<HTMLButtonElement> \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| pressed / defaultPressed | boolean | false |
| onPressedChange | (pressed: boolean) => void | optional |
| label / children | string / ReactNode | optional |
| iconOnly | boolean | false (label required for icon-only) |
| variant | ghost \| outline \| solid | ghost |
| size | sm \| md \| lg | md |
| disabled | boolean | false |
| iconPosition | start \| end \| top \| bottom | start |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
