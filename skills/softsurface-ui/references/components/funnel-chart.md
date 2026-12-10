# Funnel Chart

Native SVG funnel chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add funnel-chart
```

## Local imports and exports

```tsx
import { FunnelChart } from "./components/ui/components/charts/FunnelChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { FunnelChart } from "./components/ui/components/charts/FunnelChart";

export default function Example() {
  return (
    <>
      <FunnelChart source={"funnelChart\n{\n  \"data\": [\n    {\n      \"label\": \"Visitors\",\n      \"value\": 1000\n    },\n    {\n      \"label\": \"Sign-ups\",\n      \"value\": 420\n    },\n    {\n      \"label\": \"Trials\",\n      \"value\": 210\n    },\n    {\n      \"label\": \"Customers\",\n      \"value\": 86\n    }\n  ]\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { FunnelChart } from "./components/ui/components/charts/FunnelChart";

export default function Example() {
  return (
    <>
      <FunnelChart source={"funnelChart\n{\n  \"data\": [\n    {\n      \"label\": \"Visitors\",\n      \"value\": 1000\n    },\n    {\n      \"label\": \"Sign-ups\",\n      \"value\": 420\n    },\n    {\n      \"label\": \"Trials\",\n      \"value\": 210\n    },\n    {\n      \"label\": \"Customers\",\n      \"value\": 86\n    }\n  ]\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### FunnelChart (FunnelChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Funnel Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| readonly ChartItem[] | conditional |  |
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
