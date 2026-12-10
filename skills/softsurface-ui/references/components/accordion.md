# Accordion

Reveal or collapse related content with animated panels and accessible disclosure buttons.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add accordion
```

## Local imports and exports

```tsx
import { Accordion } from "./components/ui/components/accordion/Accordion";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { Accordion } from "./components/ui/components/accordion/Accordion";

export default function Example() {
  return (
    <>
      <Accordion items={[{ id: "faq", title: "What is Soft Surface?", content: "A reusable UI library." }]} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Accordion } from "./components/ui/components/accordion/Accordion";
import { LuInfo } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Accordion variant="default" indicatorPosition="start" items={[{id:"details",title:"Details",icon:<LuInfo />,content:"Project information."}]} />
      <Accordion variant="separated" indicatorPosition="start" items={[{id:"details",title:"Details",icon:<LuInfo />,content:"Project information."}]} />
      <Accordion variant="flush" indicatorPosition="start" items={[{id:"details",title:"Details",icon:<LuInfo />,content:"Project information."}]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### Accordion (AccordionProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| items | AccordionItem[] | required |  |
| variant | "default" \| "separated" \| "flush" \| undefined | "default" |  |
| indicatorPosition | "start" \| "end" \| undefined | "end" |  |
| value | string[] \| undefined | optional |  |
| defaultValue | string[] \| undefined | [] |  |
| onValueChange | ((value: string[]) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| items | AccordionItem[] | required |
| value / defaultValue | string[] | [] |
| onValueChange | (value: string[]) => void | optional |
| variant | default \| separated \| flush | default |
| AccordionItem.icon | ReactNode (decorative) | optional |
| indicatorPosition | start \| end | end |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
