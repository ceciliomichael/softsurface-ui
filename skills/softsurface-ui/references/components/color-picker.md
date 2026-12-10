# Color Picker

Select a color with the saturation/brightness surface, hue, preset swatches or editable HEX, RGB and HSL fields. Supports optional opacity and native form submission.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add color-picker
```

## Local imports and exports

```tsx
import { ColorPicker } from "./components/ui/components/color-picker/ColorPicker";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { useState } from "react";
import { ColorPicker } from "./components/ui/components/color-picker/ColorPicker";

export default function Example() {
  const [color, setColor] = useState("#527DAD");
  return (
    <>
      <ColorPicker label="Accent color" name="accent" value={color} onValueChange={setColor} />
    </>
  );
}
```

## Variants and customization

Output values are normalized hexadecimal strings; display format does not change the value contract.

```tsx
"use client";

import { ColorPicker } from "./components/ui/components/color-picker/ColorPicker";

export default function Example() {
  return (
    <>
      <ColorPicker presentation="inline" defaultValue="#527DADCC" showAlpha format="rgb" presets={["#527DAD","#4F947B","#B48746"]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer picker container

### ColorPicker (ColorPickerProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string \| undefined | "Color" |  |
| name | string \| undefined | optional |  |
| form | string \| undefined | optional |  |
| disabled | boolean \| undefined | false |  |
| size | ControlSize \| undefined | "md" |  |
| variant | FieldVariant \| undefined | "default" |  |
| presentation | "popover" \| "inline" \| undefined | "popover" |  |
| format | ColorFormat \| undefined | "hex" |  |
| showAlpha | boolean \| undefined | false |  |
| presets | readonly string[] \| undefined | defaultPresets |  |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | "#527DAD" |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | optional |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| value / defaultValue | string | #527DAD |
| onValueChange | (hex: string) => void | optional |
| presentation | popover \| inline | popover |
| showAlpha | boolean | false |
| size | sm \| md \| lg | md |
| name / form | string | optional |
| disabled | boolean | false |
| open / defaultOpen | boolean | false |
| onOpenChange | (open: boolean) => void | optional |
| variant | default \| outline \| ghost | default |
| format | hex \| rgb \| hsl | hex |
| presets | readonly string[] | theme-independent defaults |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
