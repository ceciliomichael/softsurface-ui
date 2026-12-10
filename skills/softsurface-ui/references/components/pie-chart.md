# Pie Chart

Proportional slices with matching legends and individually configurable colors.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add pie-chart
```

## Local imports and exports

```tsx
import { PieChart } from "./components/ui/components/charts/PieChart";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { PieChart } from "./components/ui/components/charts/PieChart";

export default function Example() {
  return (
    <>
      <PieChart source={"pie\n    title Project status\n    \"Complete\" : 42\n    \"Active\" : 28\n    \"Planned\" : 30"} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { PieChart } from "./components/ui/components/charts/PieChart";

export default function Example() {
  return (
    <>
      <PieChart data={[{"label":"Complete","value":42,"color":"#4F947B"},{"label":"Active","value":28,"color":"#527DAD"},{"label":"Planned","value":30,"color":"#B48746"}]} showSource={false} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### PieChart (PieChartProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | "Pie Chart" |  |
| showSource | boolean \| undefined | optional |  |
| imageFilename | DiagramImageFilename \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| readonly PieSliceData[] | conditional |  |
| palette | readonly string[] \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| source | string | source or data required |
| data | chart-specific structured data | source or data required |
| title | string | chart name |
| showSource | boolean | true |
| palette | readonly string[] | theme defaults |
| data[].color | opaque hex color | palette fallback |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
