# Radio Group

Choose one option from a labeled set of native radio controls.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add radio-group
```

## Local imports and exports

```tsx
import { RadioGroup } from "./components/ui/components/radio-group/RadioGroup";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { RadioGroup } from "./components/ui/components/radio-group/RadioGroup";

export default function Example() {
  return (
    <>
      <RadioGroup label="Frequency" defaultValue="daily"
        options={[{ value: "daily", label: "Daily" }, { value: "weekly", label: "Weekly" }]} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { RadioGroup } from "./components/ui/components/radio-group/RadioGroup";

export default function Example() {
  return (
    <>
      <RadioGroup label="Workspace type" variant="card" defaultValue="personal" options={[{value:"personal",label:"Personal",description:"For individuals"},{value:"team",label:"Team",description:"For organizations"}]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: fieldset

### RadioGroup (RadioGroupProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| options | RadioOption[] | required |  |
| name | string \| undefined | optional |  |
| description | string \| undefined | optional |  |
| disabled | boolean \| undefined | optional |  |
| variant | "default" \| "card" \| undefined | "default" |  |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | "" |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| value / defaultValue | string | optional |
| options | RadioOption[] | required |
| onValueChange | (value: string) => void | optional |
| name | string | generated |
| description | string | optional |
| disabled | boolean | false |
| variant | default \| card | default |
| RadioOption.description | string | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
