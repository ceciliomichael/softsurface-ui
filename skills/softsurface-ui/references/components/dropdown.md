# Dropdown

A controlled selection menu with keyboard navigation and soft floating elevation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add dropdown
```

## Local imports and exports

```tsx
import { Dropdown } from "./components/ui/components/dropdown/Dropdown";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Dropdown } from "./components/ui/components/dropdown/Dropdown";

export default function Example() {
  return (
    <>
      <Dropdown label="Environment" defaultValue="prod"
        options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />
    </>
  );
}
```

## Variants and customization

Built-in protection: Prevent option clicks from triggering unintended label activation. Selecting an option inside a surrounding label closes the list without reopening the trigger.

```tsx
"use client";

import { Dropdown } from "./components/ui/components/dropdown/Dropdown";

export default function Example() {
  return (
    <>
      <Dropdown variant="default" label="Environment" defaultValue="prod" options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />
      <Dropdown variant="outline" label="Environment" defaultValue="prod" options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />
      <Dropdown variant="ghost" label="Environment" defaultValue="prod" options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: trigger button

### Dropdown (DropdownProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| options | DropdownOption[] | required |  |
| leadingIcon | ReactNode | optional |  |
| size | ControlSize \| undefined | "md" |  |
| variant | FieldVariant \| undefined | "default" |  |
| disabled | boolean \| undefined | optional |  |
| placeholder | string \| undefined | "Select option" |  |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | "" |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | false |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| value / defaultValue | string | optional |
| options | DropdownOption[] | required |
| onValueChange | (value: string) => void | optional |
| size | sm \| md \| lg | md |
| leadingIcon | ReactNode | optional |
| name | form submission name | optional |
| disabled | boolean | false |
| open / defaultOpen | boolean | false |
| onOpenChange | (open: boolean) => void | optional |
| variant | default \| outline \| ghost | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
