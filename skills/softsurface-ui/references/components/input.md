# Input

Recessed fields with quiet edges, validation and native input behavior.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add input
```

## Local imports and exports

```tsx
import { Input, Textarea } from "./components/ui/components/input/Input";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { Input } from "./components/ui/components/input/Input";
import { LuSearch, LuLock } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Input aria-label="Email" type="email" placeholder="you@example.com" />
      <Input aria-label="Search" leadingIcon={<LuSearch />} placeholder="Search components..." />
      <Input aria-label="Password" type="password" trailingIcon={<LuLock />} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Input } from "./components/ui/components/input/Input";
import { LuSearch } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Input variant="default" aria-label="Search" placeholder="Search projects..." leadingIcon={<LuSearch />} />
      <Input variant="outline" aria-label="Search" placeholder="Search projects..." leadingIcon={<LuSearch />} />
      <Input variant="ghost" aria-label="Search" placeholder="Search projects..." leadingIcon={<LuSearch />} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: input (even when icons are present)

### Input (InputProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| size | ControlSize \| undefined | "md" |  |
| variant | FieldVariant \| undefined | "default" |  |
| htmlSize | number \| undefined | optional |  |
| leadingIcon | ReactNode | optional |  |
| trailingIcon | ReactNode | optional |  |
| ref | Ref<HTMLInputElement> \| undefined | optional |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |

### Textarea (TextareaProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| variant | FieldVariant \| undefined | "default" |  |
| ref | Ref<HTMLTextAreaElement> \| undefined | optional |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| type | HTML input type | text |
| leadingIcon / trailingIcon | ReactNode (decorative) | optional |
| aria-invalid | boolean | false |
| disabled | boolean | false |
| size | sm \| md \| lg | md |
| htmlSize | native character-width hint | optional |
| value / defaultValue | native input value | optional |
| onValueChange | (value: string) => void | optional |
| onChange | native React change event | optional |
| variant | default \| outline \| ghost | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
