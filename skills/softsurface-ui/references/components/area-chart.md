# Area Chart

Native SVG area chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add area-chart
```

## Local imports and exports

```tsx
import { AreaChart } from "./components/ui/components/charts/AreaChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { AreaChart } from "./components/ui/components/charts/AreaChart";

export default function Example() {
  return (
    <>
      <AreaChart source={"areaChart\n{\n  \"data\": {\n    \"labels\": [\n      \"Jan\",\n      \"Feb\",\n      \"Mar\",\n      \"Apr\",\n      \"May\"\n    ],\n    \"series\": [\n      {\n        \"name\": \"Revenue\",\n        \"values\": [\n          30,\n          52,\n          45,\n          76,\n          88\n        ]\n      },\n      {\n        \"name\": \"Target\",\n        \"values\": [\n          25,\n          45,\n          60,\n          75,\n          90\n        ]\n      }\n    ]\n  }\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { AreaChart } from "./components/ui/components/charts/AreaChart";

export default function Example() {
  return (
    <>
      <AreaChart source={"areaChart\n{\n  \"data\": {\n    \"labels\": [\n      \"Jan\",\n      \"Feb\",\n      \"Mar\",\n      \"Apr\",\n      \"May\"\n    ],\n    \"series\": [\n      {\n        \"name\": \"Revenue\",\n        \"values\": [\n          30,\n          52,\n          45,\n          76,\n          88\n        ]\n      },\n      {\n        \"name\": \"Target\",\n        \"values\": [\n          25,\n          45,\n          60,\n          75,\n          90\n        ]\n      }\n    ]\n  }\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### AreaChart (AreaChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Area Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| { labels: readonly string[]; series: readonly ChartSeries[]; } | conditional |  |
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
