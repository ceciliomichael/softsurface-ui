# Progress

Indicate determinate progress with a native progress element.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add progress
```

## Local imports and exports

```tsx
import { Progress } from "./components/ui/components/progress/Progress";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Progress } from "./components/ui/components/progress/Progress";

export default function Example() {
  return (
    <>
      <Progress label="Upload progress" value={65} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Progress } from "./components/ui/components/progress/Progress";

export default function Example() {
  return (
    <>
      <Progress label="Storage" value={68} tone="success" />
      <Progress label="Upload" value={40} variant="segmented" size="lg" tone="warning" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### Progress (ProgressProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| value | number | required |  |
| max | number \| undefined | 100 |  |
| label | string | required |  |
| showValue | boolean \| undefined | true |  |
| variant | "default" \| "segmented" \| undefined | "default" |  |
| size | ControlSize \| undefined | "md" |  |
| tone | Tone \| undefined | "neutral" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| value | number | required |
| max | number | 100 |
| showValue | boolean | true |
| variant | default \| segmented | default |
| size | sm \| md \| lg | md |
| tone | neutral \| success \| warning \| danger | neutral |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
