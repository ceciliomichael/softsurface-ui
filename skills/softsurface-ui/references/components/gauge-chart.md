# Gauge Chart

Native SVG gauge chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add gauge-chart
```

## Local imports and exports

```tsx
import { GaugeChart } from "./components/ui/components/charts/GaugeChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { GaugeChart } from "./components/ui/components/charts/GaugeChart";

export default function Example() {
  return (
    <>
      <GaugeChart source={"gaugeChart\n{\n  \"data\": {\n    \"label\": \"Target attainment\",\n    \"value\": 78,\n    \"min\": 0,\n    \"max\": 100\n  }\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { GaugeChart } from "./components/ui/components/charts/GaugeChart";

export default function Example() {
  return (
    <>
      <GaugeChart source={"gaugeChart\n{\n  \"data\": {\n    \"label\": \"Target attainment\",\n    \"value\": 78,\n    \"min\": 0,\n    \"max\": 100\n  }\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### GaugeChart (GaugeChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Gauge Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| { value: number; min?: number; max?: number; label?: string; color?: string; } | conditional |  |
| palette | readonly string[] \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| source | string | source or data required |
| data | chart-specific structured data | source or data required |
| title | string | chart name |
| showSource | boolean | true |
| palette | readonly string[] | theme defaults |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
