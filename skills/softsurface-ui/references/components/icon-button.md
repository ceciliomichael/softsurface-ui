# Icon Button

Compact icon actions with a required accessible label.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add icon-button
```

## Local imports and exports

```tsx
import { Button, IconButton } from "./components/ui/components/button/Button";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { IconButton } from "./components/ui/components/button/Button";
import { LuPlus } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <IconButton label="Add item"><LuPlus /></IconButton>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { IconButton } from "./components/ui/components/button/Button";
import { LuPlus } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <IconButton label="Add" variant="primary"><LuPlus /></IconButton>
      <IconButton label="Add" variant="secondary"><LuPlus /></IconButton>
      <IconButton label="Add" variant="ghost"><LuPlus /></IconButton>
      <IconButton label="Add" variant="destructive"><LuPlus /></IconButton>
      <IconButton label="Add" variant="outline"><LuPlus /></IconButton>
      <IconButton label="Add" variant="link"><LuPlus /></IconButton>
      <IconButton label="Add" shape="circle" variant="ghost"><LuPlus /></IconButton>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: button

### Button (ButtonProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| variant | "primary" \| "secondary" \| "ghost" \| "destructive" \| "outline" \| "link" \| undefined | "secondary" |  |
| size | ControlSize \| undefined | "md" |  |
| leadingIcon | ReactNode | optional |  |
| trailingIcon | ReactNode | optional |  |
| description | ReactNode | optional |  |
| align | "start" \| "center" \| "end" \| undefined | "center" |  |
| wrap | boolean \| undefined | optional |  |
| ref | Ref<HTMLButtonElement> \| undefined | optional |  |

### IconButton (IconButtonProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| shape | "default" \| "circle" \| undefined | "default" | Circle preserves the square target size while rounding all visual states. |
| children | ReactNode | required |  |
| variant | "primary" \| "secondary" \| "ghost" \| "destructive" \| "outline" \| "link" \| undefined | optional |  |
| size | ControlSize \| undefined | optional |  |
| ref | Ref<HTMLButtonElement> \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| variant | primary \| secondary \| ghost \| destructive \| outline \| link | secondary |
| size | sm \| md \| lg | md |
| children | ReactNode (icon) | required |
| shape | default \| circle | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
