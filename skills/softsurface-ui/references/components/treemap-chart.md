# Treemap Chart

Native SVG treemap chart with editable source, typed data and customizable colors.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add treemap-chart
```

## Local imports and exports

```tsx
import { TreemapChart } from "./components/ui/components/charts/TreemapChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { TreemapChart } from "./components/ui/components/charts/TreemapChart";

export default function Example() {
  return (
    <>
      <TreemapChart source={"treemapChart\n{\n  \"data\": [\n    {\n      \"label\": \"Engineering\",\n      \"children\": [\n        {\n          \"label\": \"Platform\",\n          \"value\": 32\n        },\n        {\n          \"label\": \"Product\",\n          \"value\": 24\n        }\n      ]\n    },\n    {\n      \"label\": \"Operations\",\n      \"children\": [\n        {\n          \"label\": \"Support\",\n          \"value\": 20\n        },\n        {\n          \"label\": \"Finance\",\n          \"value\": 12\n        }\n      ]\n    },\n    {\n      \"label\": \"Sales\",\n      \"value\": 12\n    }\n  ]\n}"} />
    </>
  );
}
```

## Variants and customization

Explicit item or series colors override the palette.

```tsx
"use client";

import { TreemapChart } from "./components/ui/components/charts/TreemapChart";

export default function Example() {
  return (
    <>
      <TreemapChart source={"treemapChart\n{\n  \"data\": [\n    {\n      \"label\": \"Engineering\",\n      \"children\": [\n        {\n          \"label\": \"Platform\",\n          \"value\": 32\n        },\n        {\n          \"label\": \"Product\",\n          \"value\": 24\n        }\n      ]\n    },\n    {\n      \"label\": \"Operations\",\n      \"children\": [\n        {\n          \"label\": \"Support\",\n          \"value\": 20\n        },\n        {\n          \"label\": \"Finance\",\n          \"value\": 12\n        }\n      ]\n    },\n    {\n      \"label\": \"Sales\",\n      \"value\": 12\n    }\n  ]\n}"} palette={["#527DAD","#4F947B","#B48746","#9580B8"]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### TreemapChart (TreemapChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Treemap Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| readonly TreeItem[] | conditional |  |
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
