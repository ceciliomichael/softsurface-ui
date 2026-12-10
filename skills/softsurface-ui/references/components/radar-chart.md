# Radar Chart

Native SVG radar chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add radar-chart
```

## Local imports and exports

```tsx
import { RadarChart } from "./components/ui/components/charts/RadarChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { RadarChart } from "./components/ui/components/charts/RadarChart";

export default function Example() {
  return (
    <>
      <RadarChart source={"radarChart\n{\n  \"data\": {\n    \"labels\": [\n      \"Speed\",\n      \"Reliability\",\n      \"Cost\",\n      \"Quality\",\n      \"Coverage\"\n    ],\n    \"max\": 100,\n    \"series\": [\n      {\n        \"name\": \"Product A\",\n        \"values\": [\n          85,\n          92,\n          60,\n          76,\n          88\n        ]\n      },\n      {\n        \"name\": \"Product B\",\n        \"values\": [\n          70,\n          80,\n          92,\n          90,\n          65\n        ]\n      }\n    ]\n  }\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { RadarChart } from "./components/ui/components/charts/RadarChart";

export default function Example() {
  return (
    <>
      <RadarChart source={"radarChart\n{\n  \"data\": {\n    \"labels\": [\n      \"Speed\",\n      \"Reliability\",\n      \"Cost\",\n      \"Quality\",\n      \"Coverage\"\n    ],\n    \"max\": 100,\n    \"series\": [\n      {\n        \"name\": \"Product A\",\n        \"values\": [\n          85,\n          92,\n          60,\n          76,\n          88\n        ]\n      },\n      {\n        \"name\": \"Product B\",\n        \"values\": [\n          70,\n          80,\n          92,\n          90,\n          65\n        ]\n      }\n    ]\n  }\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### RadarChart (RadarChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Radar Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| { labels: readonly string[]; series: readonly ChartSeries[]; max?: number; } | conditional |  |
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
