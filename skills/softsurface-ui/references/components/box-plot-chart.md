# Box Plot Chart

Native SVG box plot chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add box-plot-chart
```

## Local imports and exports

```tsx
import { BoxPlotChart } from "./components/ui/components/charts/BoxPlotChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { BoxPlotChart } from "./components/ui/components/charts/BoxPlotChart";

export default function Example() {
  return (
    <>
      <BoxPlotChart source={"boxplotChart\n{\n  \"data\": [\n    {\n      \"label\": \"Team A\",\n      \"values\": [\n        12,\n        14,\n        15,\n        16,\n        17,\n        18,\n        19,\n        21,\n        37\n      ]\n    },\n    {\n      \"label\": \"Team B\",\n      \"values\": [\n        8,\n        10,\n        11,\n        13,\n        14,\n        16,\n        18,\n        19\n      ]\n    },\n    {\n      \"label\": \"Team C\",\n      \"values\": [\n        13,\n        18,\n        19,\n        22,\n        25,\n        27,\n        29\n      ]\n    }\n  ]\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { BoxPlotChart } from "./components/ui/components/charts/BoxPlotChart";

export default function Example() {
  return (
    <>
      <BoxPlotChart source={"boxplotChart\n{\n  \"data\": [\n    {\n      \"label\": \"Team A\",\n      \"values\": [\n        12,\n        14,\n        15,\n        16,\n        17,\n        18,\n        19,\n        21,\n        37\n      ]\n    },\n    {\n      \"label\": \"Team B\",\n      \"values\": [\n        8,\n        10,\n        11,\n        13,\n        14,\n        16,\n        18,\n        19\n      ]\n    },\n    {\n      \"label\": \"Team C\",\n      \"values\": [\n        13,\n        18,\n        19,\n        22,\n        25,\n        27,\n        29\n      ]\n    }\n  ]\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### BoxPlotChart (BoxPlotChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Box Plot Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| readonly { label: string; values: readonly number[]; color?: string; }[] | conditional |  |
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
