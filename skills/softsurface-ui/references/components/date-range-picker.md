# Date Range Picker

Select start and end dates, with optional range presets. Completed ranges submit JSON through a named hidden field.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add date-range-picker
```

## Local imports and exports

```tsx
import { DateRangePicker } from "./components/ui/components/date-range-picker/DateRangePicker";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { DateRangePicker } from "./components/ui/components/date-range-picker/DateRangePicker";

export default function Example() {
  return (
    <>
      <DateRangePicker label="Project dates" name="dates" presets={[{ label: "First week", value: { start: "2026-12-01", end: "2026-12-07" } }]} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { DateRangePicker } from "./components/ui/components/date-range-picker/DateRangePicker";

export default function Example() {
  return (
    <>
      <DateRangePicker variant="default" label="Project dates" numberOfMonths={2} navigation="dropdown" />
      <DateRangePicker variant="outline" label="Project dates" numberOfMonths={2} navigation="dropdown" />
      <DateRangePicker variant="ghost" label="Project dates" numberOfMonths={2} navigation="dropdown" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer picker container

### DateRangePicker (DateRangePickerProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| placeholder | string \| undefined | "Select date range" |  |
| presets | DateRangePreset[] \| undefined | [] |  |
| numberOfMonths | 2 \| 1 \| undefined | 1 |  |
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
| value | DateRange \| undefined | optional |  |
| defaultValue | DateRange \| undefined | { start: null, end: null } |  |
| onValueChange | ((value: DateRange) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| value / defaultValue | DateRange { start, end } | both null |
| onValueChange | (value: DateRange) => void | optional |
| presets | DateRangePreset[] | [] |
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
| numberOfMonths | 1 \| 2 | 1 |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
