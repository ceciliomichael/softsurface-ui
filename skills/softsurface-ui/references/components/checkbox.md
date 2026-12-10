# Checkbox

Select independent options using a native checkbox with a soft custom surface.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add checkbox
```

## Local imports and exports

```tsx
import { Checkbox } from "./components/ui/components/checkbox/Checkbox";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Checkbox } from "./components/ui/components/checkbox/Checkbox";

export default function Example() {
  return (
    <>
      <Checkbox label="Enable notifications" defaultChecked />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Checkbox } from "./components/ui/components/checkbox/Checkbox";

export default function Example() {
  return (
    <>
      <Checkbox label="Email notifications" variant="card" defaultChecked />
      <Checkbox label="Weekly digest" variant="card" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native checkbox input

### Checkbox (CheckboxProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| variant | "default" \| "card" \| undefined | "default" |  |
| onCheckedChange | ((checked: boolean) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| checked / defaultChecked | boolean | native |
| onCheckedChange | (checked: boolean) => void | optional |
| disabled | boolean | false |
| onChange | native React change event | optional |
| name / value / required | native input attributes | optional |
| variant | default \| card | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
