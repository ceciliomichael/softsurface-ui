# Button

Trigger actions with neutral, expressive variants and consistent sizing.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add button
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

import { Button } from "./components/ui/components/button/Button";
import { LuSettings, LuArrowUpRight } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Button variant="primary">Create project</Button>
      <Button>Cancel</Button>
      <Button variant="ghost">Details</Button>
      <Button variant="destructive">Delete</Button>
      <Button align="start" description="Manage application preferences" leadingIcon={<LuSettings />} trailingIcon={<LuArrowUpRight />}>Settings</Button>
    </>
  );
}
```

## Variants and customization

Descriptions wrap and expand the button by default. Set wrap={false} for ellipsis, or wrap for a multiline label without a description. Alignment is independent of the variant. Existing single-line controls retain their geometry.

```tsx
"use client";

import { Button } from "./components/ui/components/button/Button";
import { LuSettings, LuChevronRight } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Button variant="primary">primary</Button>
      <Button variant="secondary">secondary</Button>
      <Button variant="ghost">ghost</Button>
      <Button variant="destructive">destructive</Button>
      <Button variant="outline">outline</Button>
      <Button variant="link">link</Button>
      <Button align="start" description="Manage application preferences, notifications and security settings." leadingIcon={<LuSettings />} trailingIcon={<LuChevronRight />} style={{ width: "100%", maxWidth: 280 }}>General settings</Button>
      <Button variant="outline" align="end" wrap={false} description="Continue to the next step" trailingIcon={<LuChevronRight />}>Continue</Button>
      <Button variant="primary" description="Start with a new workspace">Create project</Button>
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
| variant | primary \| secondary \| ghost \| destructive \| outline \| link | secondary |
| size | sm \| md \| lg | md |
| disabled | boolean | false |
| leadingIcon / trailingIcon | ReactNode | optional |
| description | ReactNode | optional |
| align | start \| center \| end | center |
| wrap | boolean | true with description; otherwise false |
| onClick | native mouse event | optional |
| type | button \| submit \| reset | button |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
