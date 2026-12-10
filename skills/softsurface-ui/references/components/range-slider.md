# Range Slider

Select a bounded numeric interval with two independently focusable native range controls. Drag either thumb or click the track; arrow keys adjust the focused thumb. Thumbs cannot cross. Named fields submit nameMin and nameMax.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add range-slider
```

## Local imports and exports

```tsx
import { RangeSlider } from "./components/ui/components/range-slider/RangeSlider";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { RangeSlider } from "./components/ui/components/range-slider/RangeSlider";

export default function Example() {
  return (
    <>
      <RangeSlider label="Budget range" name="budget" min={0} max={100} step={5} defaultValue={[20, 80]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer group (two labeled native range inputs)

### RangeSlider (RangeSliderProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| min | number \| undefined | 0 |  |
| max | number \| undefined | 100 |  |
| step | number \| undefined | 1 |  |
| disabled | boolean \| undefined | false |  |
| name | string \| undefined | optional |  |
| form | string \| undefined | optional |  |
| lowerLabel | string \| undefined | "Minimum" |  |
| upperLabel | string \| undefined | "Maximum" |  |
| value | RangeSliderValue \| undefined | optional |  |
| defaultValue | RangeSliderValue \| undefined | optional |  |
| onValueChange | ((value: RangeSliderValue) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| value / defaultValue | [number, number] | [min, max] |
| onValueChange | (value: [number, number]) => void | optional |
| min / max / step | number | 0 / 100 / 1 |
| disabled | boolean | false |
| name / form | string | optional |
| lowerLabel / upperLabel | string | Minimum / Maximum |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
