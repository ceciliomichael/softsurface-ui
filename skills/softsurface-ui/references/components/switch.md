# Switch

A 44 × 24px pill switch with a smoothly sliding thumb and controlled state.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add switch
```

## Local imports and exports

```tsx
import { Switch } from "./components/ui/components/switch/Switch";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Switch } from "./components/ui/components/switch/Switch";

export default function Example() {
  return (
    <>
      <Switch label="Notifications" defaultChecked />
      <Switch label="Disabled" disabled />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Switch } from "./components/ui/components/switch/Switch";

export default function Example() {
  return (
    <>
      <Switch label="Small" size="sm" defaultChecked />
      <Switch label="Medium" defaultChecked />
      <Switch label="Large" size="lg" defaultChecked />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: switch button

### Switch (SwitchProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| value | string \| undefined | "on" |  |
| size | ControlSize \| undefined | "md" |  |
| checked | boolean \| undefined | optional |  |
| onCheckedChange | ((checked: boolean) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| checked / defaultChecked | boolean | optional |
| onCheckedChange | (checked: boolean) => void | optional |
| label | string | required |
| disabled | boolean | false |
| className | string | optional (track) |
| name / value | form submission name / string | optional / on |
| size | sm \| md \| lg | md |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
