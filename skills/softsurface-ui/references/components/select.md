# Select

A single-select form field using SoftSurfaceUI's custom Dropdown menu, with native form submission, required validation and keyboard navigation.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add select
```

## Local imports and exports

```tsx
import { Select } from "./components/ui/components/select/Select";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Select } from "./components/ui/components/select/Select";

export default function Example() {
  return (
    <>
      <Select label="Environment" name="environment" defaultValue="prod" placeholder="Select environment" options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Select } from "./components/ui/components/select/Select";

export default function Example() {
  return (
    <>
      <Select variant="default" label="Environment" defaultValue="prod" options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />
      <Select variant="outline" label="Environment" defaultValue="prod" options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />
      <Select variant="ghost" label="Environment" defaultValue="prod" options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: Dropdown trigger button (native select handles form submission and validation internally)

### Select (SelectProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| required | boolean \| undefined | optional |  |
| autoComplete | string \| undefined | optional |  |
| onChange | ChangeEventHandler<HTMLSelectElement> \| undefined | optional |  |
| onInvalid | FormEventHandler<HTMLSelectElement> \| undefined | optional |  |
| leadingIcon | ReactNode | optional |  |
| variant | FieldVariant \| undefined | optional |  |
| size | ControlSize \| undefined | optional |  |
| disabled | boolean \| undefined | optional |  |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | optional |  |
| placeholder | string \| undefined | optional |  |
| label | string | required |  |
| open | boolean \| undefined | optional |  |
| options | DropdownOption[] | required |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |
| defaultOpen | boolean \| undefined | optional |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| options | SelectOption[] | required |
| value / defaultValue | string | optional |
| onValueChange | (value: string) => void | optional |
| placeholder | string | optional (reserves empty value) |
| name / form / required / disabled | native form attributes | optional |
| size | sm \| md \| lg | md |
| leadingIcon | ReactNode | optional |
| onChange | native React change event | optional |
| open / defaultOpen | boolean | false |
| onOpenChange | (open: boolean) => void | optional |
| variant | default \| outline \| ghost | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
