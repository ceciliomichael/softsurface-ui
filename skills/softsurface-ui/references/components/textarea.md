# Textarea

Multi-line text entry with the same field styling.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add textarea
```

## Local imports and exports

```tsx
import { Input, Textarea } from "./components/ui/components/input/Input";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Textarea } from "./components/ui/components/input/Input";

export default function Example() {
  return (
    <>
      <Textarea aria-label="Description" placeholder="Describe your project" />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Textarea } from "./components/ui/components/input/Input";

export default function Example() {
  return (
    <>
      <Textarea variant="default" aria-label="Description" placeholder="Describe your project" />
      <Textarea variant="outline" aria-label="Description" placeholder="Describe your project" />
      <Textarea variant="ghost" aria-label="Description" placeholder="Describe your project" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: textarea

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
| rows | number | native default |
| disabled | boolean | false |
| value / defaultValue | native textarea value | optional |
| onValueChange | (value: string) => void | optional |
| onChange | native React change event | optional |
| variant | default \| outline \| ghost | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
