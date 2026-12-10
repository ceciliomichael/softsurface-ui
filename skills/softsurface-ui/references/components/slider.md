# Slider

Select a numeric value within a range using native keyboard and pointer controls.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add slider
```

## Local imports and exports

```tsx
import { Slider } from "./components/ui/components/slider/Slider";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Slider } from "./components/ui/components/slider/Slider";

export default function Example() {
  return (
    <>
      <Slider label="Volume" defaultValue={60} min={0} max={100} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: range input

### Slider (SliderProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| value | number \| undefined | optional |  |
| defaultValue | number \| undefined | optional |  |
| onValueChange | ((value: number) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| value / defaultValue | number | optional |
| onValueChange | (value: number) => void | optional |
| min / max / step | number | 0 / 100 / 1 |
| onChange | native React change event | optional |
| disabled | boolean | false |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
