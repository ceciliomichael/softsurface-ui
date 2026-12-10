# XY Chart

Native bar, line and combined charts with named series and customizable colors.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add xy-chart
```

## Local imports and exports

```tsx
import { XYChart } from "./components/ui/components/charts/XYChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { XYChart } from "./components/ui/components/charts/XYChart";

export default function Example() {
  return (
    <>
      <XYChart source={"xychart\n    title Monthly activity\n    x-axis [Jan, Feb, Mar, Apr, May]\n    y-axis \"Requests\" 0 --> 100\n    bar \"Requests\" [30, 52, 45, 76, 88]\n    line \"Target\" [25, 45, 60, 75, 90]"} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { XYChart } from "./components/ui/components/charts/XYChart";

export default function Example() {
  return (
    <>
      <XYChart data={{"labels":["Jan","Feb","Mar"],"series":[{"name":"Revenue","type":"bar","values":[30,52,45],"color":"#527DAD"},{"name":"Target","type":"line","values":[40,45,60],"color":"#4F947B"}]}} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### XYChart (XYChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "XY Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| XYChartData | conditional |  |
| palette | readonly string[] \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| source | string | source or data required |
| data | chart-specific structured data | source or data required |
| title | string | chart name |
| showSource | boolean | true |
| palette | readonly string[] | theme defaults |
| data.series[].name | string | required |
| data.series[].color | opaque hex color | palette fallback |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
