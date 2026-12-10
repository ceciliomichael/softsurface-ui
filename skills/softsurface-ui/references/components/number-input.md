# Number Input

Enter numbers directly or adjust them with increment and decrement buttons.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add number-input
```

## Local imports and exports

```tsx
import { NumberInput } from "./components/ui/components/number-input/NumberInput";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { NumberInput } from "./components/ui/components/number-input/NumberInput";

export default function Example() {
  return (
    <>
      <NumberInput aria-label="Retention days" defaultValue={30} min={1} max={365} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { NumberInput } from "./components/ui/components/number-input/NumberInput";

export default function Example() {
  return (
    <>
      <NumberInput variant="default" aria-label="Quantity" min={0} defaultValue={10} />
      <NumberInput variant="outline" aria-label="Quantity" min={0} defaultValue={10} />
      <NumberInput variant="ghost" aria-label="Quantity" min={0} defaultValue={10} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: number input

### NumberInput (NumberInputProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| min | number \| undefined | optional |  |
| max | number \| undefined | optional |  |
| step | number \| undefined | 1 |  |
| leadingIcon | ReactNode | optional |  |
| trailingIcon | ReactNode | optional |  |
| variant | FieldVariant \| undefined | optional |  |
| size | ControlSize \| undefined | "md" |  |
| ref | Ref<HTMLInputElement> \| undefined | optional |  |
| htmlSize | number \| undefined | optional |  |
| value | number \| null \| undefined | optional |  |
| defaultValue | number \| null \| undefined | null |  |
| onValueChange | ((value: number \| null) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| value / defaultValue | number \| null | optional |
| onValueChange | (value: number \| null) => void | optional |
| min / max | number | optional |
| step | number | 1 |
| size | sm \| md \| lg | md |
| onChange | native React change event | optional |
| disabled / readOnly | boolean | false |
| name | form submission name | optional |
| variant | default \| outline \| ghost | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
