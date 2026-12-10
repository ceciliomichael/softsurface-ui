# Date Time Picker

Choose a local date and time in one floating panel. Apply commits the draft, while Cancel discards it. Values use YYYY-MM-DDTHH:mm.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add date-time-picker
```

## Local imports and exports

```tsx
import { DateTimePicker } from "./components/ui/components/date-time-picker/DateTimePicker";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { DateTimePicker } from "./components/ui/components/date-time-picker/DateTimePicker";

export default function Example() {
  return (
    <>
      <DateTimePicker label="Schedule" name="schedule" minuteStep={5} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { DateTimePicker } from "./components/ui/components/date-time-picker/DateTimePicker";

export default function Example() {
  return (
    <>
      <DateTimePicker variant="default" label="Schedule" navigation="dropdown" minuteStep={5} />
      <DateTimePicker variant="outline" label="Schedule" navigation="dropdown" minuteStep={5} />
      <DateTimePicker variant="ghost" label="Schedule" navigation="dropdown" minuteStep={5} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer picker container

### DateTimePicker (DateTimePickerProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| placeholder | string \| undefined | "Select date and time" |  |
| format | "12h" \| "24h" \| undefined | "12h" |  |
| minuteStep | number \| undefined | optional |  |
| label | string | required |  |
| name | string \| undefined | optional |  |
| form | string \| undefined | optional |  |
| size | ControlSize \| undefined | optional |  |
| variant | FieldVariant \| undefined | "default" |  |
| disabled | boolean \| undefined | optional |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | optional |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |
| locale | string \| undefined | optional |  |
| weekStartsOn | 0 \| 2 \| 1 \| 3 \| 4 \| 5 \| 6 \| undefined | optional |  |
| min | string \| undefined | optional |  |
| max | string \| undefined | optional |  |
| disabledDates | ((date: CalendarDate) => boolean) \| undefined | optional |  |
| navigation | "buttons" \| "dropdown" \| undefined | optional |  |
| value | string \| null \| undefined | optional |  |
| defaultValue | string \| null \| undefined | null |  |
| onValueChange | ((value: string \| null) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| value / defaultValue | string \| null | null |
| onValueChange | (value: string \| null) => void | optional |
| label | string | required |
| placeholder | string | component default |
| name / form | string | optional |
| size | sm \| md \| lg | md |
| open / defaultOpen | boolean | false |
| onOpenChange | (open: boolean) => void | optional |
| locale | string | browser locale |
| weekStartsOn | 0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 | 0 |
| min / max | YYYY-MM-DD | optional |
| disabledDates | (date: string) => boolean | optional |
| disabled | boolean | false |
| format | 12h \| 24h | 12h |
| minuteStep | number | 1 |
| variant | default \| outline \| ghost | default |
| navigation | buttons \| dropdown | buttons |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
