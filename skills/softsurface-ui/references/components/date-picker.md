# Date Picker

Select a local calendar date in a floating panel. Named fields submit YYYY-MM-DD without timezone conversion.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add date-picker
```

## Local imports and exports

```tsx
import { DatePicker } from "./components/ui/components/date-picker/DatePicker";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { DatePicker } from "./components/ui/components/date-picker/DatePicker";

export default function Example() {
  return (
    <>
      <DatePicker label="Due date" name="dueDate" defaultValue="2026-12-04" />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { DatePicker } from "./components/ui/components/date-picker/DatePicker";

export default function Example() {
  return (
    <>
      <DatePicker variant="default" label="Due date" navigation="dropdown" defaultValue="2026-12-04" />
      <DatePicker variant="outline" label="Due date" navigation="dropdown" defaultValue="2026-12-04" />
      <DatePicker variant="ghost" label="Due date" navigation="dropdown" defaultValue="2026-12-04" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer picker container

### DatePicker (DatePickerProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| placeholder | string \| undefined | "Select date" |  |
| label | string | required |  |
| name | string \| undefined | optional |  |
| form | string \| undefined | optional |  |
| size | ControlSize \| undefined | optional |  |
| variant | FieldVariant \| undefined | optional |  |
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
| variant | default \| outline \| ghost | default |
| navigation | buttons \| dropdown | buttons |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
