# Gantt Chart

Date-aligned schedules, dependencies and milestones with task, section and status colors.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add gantt-chart
```

## Local imports and exports

```tsx
import { GanttChart } from "./components/ui/components/charts/GanttChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { GanttChart } from "./components/ui/components/charts/GanttChart";

export default function Example() {
  return (
    <>
      <GanttChart source={"gantt\n    title Release plan\n    dateFormat YYYY-MM-DD\n    section Design\n    Specification :done, spec, 2026-12-01, 3d\n    section Development\n    Build :active, build, after spec, 7d\n    Test :test, after build, 3d\n    Release :milestone, release, after test, 0d"} />
    </>
  );
}
```

## Variants and customization

Explicit task colors override section colors, which override status colors.

```tsx
"use client";

import { GanttChart } from "./components/ui/components/charts/GanttChart";

export default function Example() {
  return (
    <>
      <GanttChart source={"gantt\nsection Development\nBuild :active, build, 2026-12-01, 7d, color:#527DAD\nTest :test, after build, 3d\nsection Release\nRelease :milestone, release, after test, 0d"} sectionColors={{"Development":"#4F947B"}} statusColors={{"milestone":"#9B79B6"}} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### GanttChart (GanttChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Gantt Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| readonly DiagramTask[] | conditional |  |
| sectionColors | Readonly<Record<string, string>> \| undefined | optional |  |
| statusColors | Readonly<Partial<Record<"default" \| NonNullable<"done" \| "active" \| "crit" \| "milestone" \| undefined>, string>>> \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| source | string | source or data required |
| data | chart-specific structured data | source or data required |
| title | string | chart name |
| showSource | boolean | true |
| sectionColors | Record<string,string> | optional |
| statusColors | Partial<Record<status,string>> | optional |
| data[].color / color: | opaque hex color | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
