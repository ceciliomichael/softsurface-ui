# Form Field

Compose a label, control, description and validation message with consistent spacing.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add form-field input
```

## Local imports and exports

```tsx
import { FormField } from "./components/ui/components/form-field/FormField";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { FormField } from "./components/ui/components/form-field/FormField";
import { Input } from "./components/ui/components/input/Input";

export default function Example() {
  return (
    <>
      <FormField label="Email" htmlFor="email" description="Your work email.">
        <Input id="email" type="email" aria-describedby="email-description" />
      </FormField>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { FormField } from "./components/ui/components/form-field/FormField";
import { Input } from "./components/ui/components/input/Input";

export default function Example() {
  return (
    <>
      <FormField label="Name" htmlFor="horizontal-name" orientation="horizontal" description="Visible to your team."><Input id="horizontal-name" aria-describedby="horizontal-name-description" /></FormField>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### FormField (FormFieldProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| htmlFor | string | required |  |
| description | string \| undefined | optional |  |
| error | string \| undefined | optional |  |
| children | ReactNode | required |  |
| required | boolean \| undefined | optional |  |
| orientation | "horizontal" \| "vertical" \| undefined | "vertical" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| htmlFor | string | required |
| description / error | string | optional |
| required | boolean | false |
| children | ReactNode | required |
| orientation | horizontal \| vertical | vertical |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
