# Histogram Chart

Native SVG histogram chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add histogram-chart
```

## Local imports and exports

```tsx
import { HistogramChart } from "./components/ui/components/charts/HistogramChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { HistogramChart } from "./components/ui/components/charts/HistogramChart";

export default function Example() {
  return (
    <>
      <HistogramChart source={"histogramChart\n{\n  \"data\": {\n    \"values\": [\n      12,\n      14,\n      15,\n      15,\n      16,\n      18,\n      18,\n      19,\n      19,\n      20,\n      21,\n      21,\n      22,\n      23,\n      24,\n      24,\n      25,\n      26,\n      28,\n      30\n    ],\n    \"bins\": 7\n  }\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { HistogramChart } from "./components/ui/components/charts/HistogramChart";

export default function Example() {
  return (
    <>
      <HistogramChart source={"histogramChart\n{\n  \"data\": {\n    \"values\": [\n      12,\n      14,\n      15,\n      15,\n      16,\n      18,\n      18,\n      19,\n      19,\n      20,\n      21,\n      21,\n      22,\n      23,\n      24,\n      24,\n      25,\n      26,\n      28,\n      30\n    ],\n    \"bins\": 7\n  }\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### HistogramChart (HistogramChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Histogram Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| { values: readonly number[]; bins?: number; color?: string; } | conditional |  |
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
