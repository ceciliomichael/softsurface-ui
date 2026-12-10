# Bubble Chart

Native SVG bubble chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add bubble-chart
```

## Local imports and exports

```tsx
import { BubbleChart } from "./components/ui/components/charts/BubbleChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { BubbleChart } from "./components/ui/components/charts/BubbleChart";

export default function Example() {
  return (
    <>
      <BubbleChart source={"bubbleChart\n{\n  \"data\": {\n    \"series\": [\n      {\n        \"name\": \"Markets\",\n        \"points\": [\n          {\n            \"x\": 10,\n            \"y\": 25,\n            \"size\": 8,\n            \"label\": \"North\"\n          },\n          {\n            \"x\": 25,\n            \"y\": 40,\n            \"size\": 32,\n            \"label\": \"South\"\n          },\n          {\n            \"x\": 40,\n            \"y\": 18,\n            \"size\": 16,\n            \"label\": \"West\"\n          },\n          {\n            \"x\": 48,\n            \"y\": 52,\n            \"size\": 50,\n            \"label\": \"East\"\n          }\n        ]\n      }\n    ]\n  }\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { BubbleChart } from "./components/ui/components/charts/BubbleChart";

export default function Example() {
  return (
    <>
      <BubbleChart source={"bubbleChart\n{\n  \"data\": {\n    \"series\": [\n      {\n        \"name\": \"Markets\",\n        \"points\": [\n          {\n            \"x\": 10,\n            \"y\": 25,\n            \"size\": 8,\n            \"label\": \"North\"\n          },\n          {\n            \"x\": 25,\n            \"y\": 40,\n            \"size\": 32,\n            \"label\": \"South\"\n          },\n          {\n            \"x\": 40,\n            \"y\": 18,\n            \"size\": 16,\n            \"label\": \"West\"\n          },\n          {\n            \"x\": 48,\n            \"y\": 52,\n            \"size\": 50,\n            \"label\": \"East\"\n          }\n        ]\n      }\n    ]\n  }\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### BubbleChart (BubbleChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Bubble Chart" |  |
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
