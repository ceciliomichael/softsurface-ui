# Calendar

A compact date grid with single, multiple and range selection. Arrow keys move between days, Page Up and Page Down change months.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add calendar card
```

## Local imports and exports

```tsx
import { Calendar } from "./components/ui/components/calendar/Calendar";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Card } from "./components/ui/components/card/Card";
import { Calendar } from "./components/ui/components/calendar/Calendar";

export default function Example() {
  return (
    <>
      <Card style={{ padding: 12, width: "fit-content" }}>
        <Calendar defaultValue="2026-12-04" />
      </Card>
      <Card style={{ padding: 12, width: "fit-content" }}>
        <Calendar mode="range" defaultValue={{ start: "2026-12-07", end: "2026-12-11" }} />
      </Card>
      <Card style={{ padding: 12, width: "fit-content" }}>
        <Calendar mode="multiple" defaultValue={["2026-12-02", "2026-12-09"]} />
      </Card>
    </>
  );
}
```

## Variants and customization

Multiple months wrap onto separate rows in narrow containers. Calendar remains surface-independent.

```tsx
"use client";

import { Card } from "./components/ui/components/card/Card";
import { Calendar } from "./components/ui/components/calendar/Calendar";

export default function Example() {
  return (
    <>
      <Card style={{ width: "fit-content", maxWidth: "100%" }}>
        <Calendar mode="range" numberOfMonths={2} navigation="dropdown" defaultMonth="2026-12-01" />
      </Card>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer calendar container

### Calendar (CalendarProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| locale | string \| undefined | optional |  |
| weekStartsOn | 0 \| 2 \| 1 \| 3 \| 4 \| 5 \| 6 \| undefined | 0 |  |
| min | string \| undefined | optional |  |
| max | string \| undefined | optional |  |
| disabledDates | ((date: CalendarDate) => boolean) \| undefined | optional |  |
| disabled | boolean \| undefined | false |  |
| navigation | "buttons" \| "dropdown" \| undefined | "buttons" |  |
| mode | "single" \| undefined \| "multiple" \| "range" | conditional |  |
| value | string \| null \| undefined \| string[] \| undefined \| DateRange \| undefined | optional |  |
| defaultValue | string \| null \| undefined \| string[] \| undefined \| DateRange \| undefined | optional |  |
| onValueChange | ((value: string \| null) => void) \| undefined \| ((value: string[]) => void) \| undefined \| ((value: DateRange) => void) \| undefined | optional |  |
| month | string \| undefined | optional |  |
| defaultMonth | string \| undefined | optional |  |
| onMonthChange | ((month: CalendarDate) => void) \| undefined | optional |  |
| numberOfMonths | number \| undefined | 1 |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| mode | single \| multiple \| range | single |
| value / defaultValue | string \| null, string[], or DateRange | mode-specific empty |
| onValueChange | callback matching mode | optional |
| month / defaultMonth | YYYY-MM-DD | selected month or today |
| onMonthChange | (month: string) => void | optional |
| locale | string | browser locale |
| weekStartsOn | 0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 | 0 |
| min / max | YYYY-MM-DD | optional |
| disabledDates | (date: string) => boolean | optional |
| disabled | boolean | false |
| numberOfMonths | number (1-3) | 1 |
| navigation | buttons \| dropdown | buttons |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
