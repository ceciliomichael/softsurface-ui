# Time Picker

Choose hours and minutes using the existing dropdown controls. Values use HH:mm in 24-hour notation regardless of display format.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add time-picker
```

## Local imports and exports

```tsx
import { TimePicker } from "./components/ui/components/time-picker/TimePicker";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { TimePicker } from "./components/ui/components/time-picker/TimePicker";

export default function Example() {
  return (
    <>
      <TimePicker label="Meeting time" defaultValue="09:30" minuteStep={5} />
      <TimePicker label="24-hour time" format="24h" defaultValue="14:45" />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { TimePicker } from "./components/ui/components/time-picker/TimePicker";

export default function Example() {
  return (
    <>
      <TimePicker variant="default" label="Meeting" defaultValue="09:30" minuteStep={5} />
      <TimePicker variant="outline" label="Meeting" defaultValue="09:30" minuteStep={5} />
      <TimePicker variant="ghost" label="Meeting" defaultValue="09:30" minuteStep={5} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer time-control group

### TimePicker (TimePickerProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| name | string \| undefined | optional |  |
| form | string \| undefined | optional |  |
| format | "12h" \| "24h" \| undefined | "12h" |  |
| minuteStep | number \| undefined | 1 |  |
| size | ControlSize \| undefined | "md" |  |
| variant | FieldVariant \| undefined | "default" |  |
| disabled | boolean \| undefined | optional |  |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | "09:00" |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| value / defaultValue | HH:mm | 09:00 |
| onValueChange | (value: string) => void | optional |
| name / form | string | optional |
| size | sm \| md \| lg | md |
| disabled | boolean | false |
| format | 12h \| 24h | 12h |
| minuteStep | number | 1 |
| variant | default \| outline \| ghost | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
