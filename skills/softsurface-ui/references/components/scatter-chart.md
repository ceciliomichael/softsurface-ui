# Scatter Chart

Native SVG scatter chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add scatter-chart
```

## Local imports and exports

```tsx
import { ScatterChart } from "./components/ui/components/charts/ScatterChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { ScatterChart } from "./components/ui/components/charts/ScatterChart";

export default function Example() {
  return (
    <>
      <ScatterChart source={"scatterChart\n{\n  \"data\": {\n    \"series\": [\n      {\n        \"name\": \"Campaign A\",\n        \"points\": [\n          {\n            \"x\": 1,\n            \"y\": 4\n          },\n          {\n            \"x\": 3,\n            \"y\": 8\n          },\n          {\n            \"x\": 5,\n            \"y\": 7\n          },\n          {\n            \"x\": 6,\n            \"y\": 12\n          },\n          {\n            \"x\": 8,\n            \"y\": 16\n          }\n        ]\n      },\n      {\n        \"name\": \"Campaign B\",\n        \"points\": [\n          {\n            \"x\": 2,\n            \"y\": 3\n          },\n          {\n            \"x\": 4,\n            \"y\": 5\n          },\n          {\n            \"x\": 7,\n            \"y\": 9\n          }\n        ]\n      }\n    ]\n  }\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { ScatterChart } from "./components/ui/components/charts/ScatterChart";

export default function Example() {
  return (
    <>
      <ScatterChart source={"scatterChart\n{\n  \"data\": {\n    \"series\": [\n      {\n        \"name\": \"Campaign A\",\n        \"points\": [\n          {\n            \"x\": 1,\n            \"y\": 4\n          },\n          {\n            \"x\": 3,\n            \"y\": 8\n          },\n          {\n            \"x\": 5,\n            \"y\": 7\n          },\n          {\n            \"x\": 6,\n            \"y\": 12\n          },\n          {\n            \"x\": 8,\n            \"y\": 16\n          }\n        ]\n      },\n      {\n        \"name\": \"Campaign B\",\n        \"points\": [\n          {\n            \"x\": 2,\n            \"y\": 3\n          },\n          {\n            \"x\": 4,\n            \"y\": 5\n          },\n          {\n            \"x\": 7,\n            \"y\": 9\n          }\n        ]\n      }\n    ]\n  }\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### ScatterChart (ScatterChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Scatter Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| { series: readonly PointSeries[]; } | conditional |  |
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
