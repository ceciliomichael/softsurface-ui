# Heatmap Chart

Native SVG heatmap chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add heatmap-chart
```

## Local imports and exports

```tsx
import { HeatmapChart } from "./components/ui/components/charts/HeatmapChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { HeatmapChart } from "./components/ui/components/charts/HeatmapChart";

export default function Example() {
  return (
    <>
      <HeatmapChart source={"heatmapChart\n{\n  \"data\": {\n    \"rows\": [\n      \"Monday\",\n      \"Tuesday\",\n      \"Wednesday\",\n      \"Thursday\",\n      \"Friday\"\n    ],\n    \"columns\": [\n      \"09:00\",\n      \"11:00\",\n      \"13:00\",\n      \"15:00\"\n    ],\n    \"values\": [\n      [\n        12,\n        25,\n        16,\n        28\n      ],\n      [\n        20,\n        29,\n        33,\n        21\n      ],\n      [\n        18,\n        35,\n        42,\n        30\n      ],\n      [\n        24,\n        30,\n        36,\n        45\n      ],\n      [\n        8,\n        22,\n        18,\n        12\n      ]\n    ]\n  }\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { HeatmapChart } from "./components/ui/components/charts/HeatmapChart";

export default function Example() {
  return (
    <>
      <HeatmapChart source={"heatmapChart\n{\n  \"data\": {\n    \"rows\": [\n      \"Monday\",\n      \"Tuesday\",\n      \"Wednesday\",\n      \"Thursday\",\n      \"Friday\"\n    ],\n    \"columns\": [\n      \"09:00\",\n      \"11:00\",\n      \"13:00\",\n      \"15:00\"\n    ],\n    \"values\": [\n      [\n        12,\n        25,\n        16,\n        28\n      ],\n      [\n        20,\n        29,\n        33,\n        21\n      ],\n      [\n        18,\n        35,\n        42,\n        30\n      ],\n      [\n        24,\n        30,\n        36,\n        45\n      ],\n      [\n        8,\n        22,\n        18,\n        12\n      ]\n    ]\n  }\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### HeatmapChart (HeatmapChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Heatmap Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| { rows: readonly string[]; columns: readonly string[]; values: readonly (readonly number[])[]; color?: string; } | conditional |  |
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
