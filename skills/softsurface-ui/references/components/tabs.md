# Tabs

Switch between related content panels with raised segmented tabs and keyboard navigation.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add tabs
```

## Local imports and exports

```tsx
import { Tabs } from "./components/ui/components/tabs/Tabs";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { Tabs } from "./components/ui/components/tabs/Tabs";

export default function Example() {
  return (
    <>
      <Tabs label="Project" defaultValue="overview" items={[
        { value: "overview", label: "Overview", content: <p>Overview content</p> },
        { value: "settings", label: "Settings", content: <p>Settings content</p> },
      ]} />
    </>
  );
}
```

## Variants and customization

Compose the tab background, selection treatment, indicator, icons and orientation. Arrow keys follow the tab orientation; Home and End jump between enabled tabs.

```tsx
"use client";

import { Tabs } from "./components/ui/components/tabs/Tabs";
import { LuWorkflow, LuTarget, LuDatabase, LuActivity } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Tabs label="Workspace" variant="line" selectedStyle="ghost" indicator="bottom" iconPosition="top" fullWidth items={[
        { value: "workflows", label: "Workflows", icon: <LuWorkflow />, content: "Manage workflows." },
        { value: "elements", label: "Elements", icon: <LuTarget />, content: "Inspect elements." },
        { value: "data", label: "Data", icon: <LuDatabase />, content: "Review data." },
        { value: "log", label: "Run log", icon: <LuActivity />, content: "Review execution history." },
      ]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### Tabs (TabsProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| items | TabItem[] | required |  |
| variant | "ghost" \| "default" \| "line" \| undefined | "default" |  |
| selectedStyle | "ghost" \| "default" \| "none" \| undefined | "default" |  |
| indicator | "start" \| "end" \| "top" \| "bottom" \| "none" \| "auto" \| undefined | "auto" |  |
| iconPosition | "start" \| "end" \| "top" \| "bottom" \| undefined | "start" |  |
| orientation | "horizontal" \| "vertical" \| undefined | "horizontal" |  |
| size | ControlSize \| undefined | "sm" |  |
| fullWidth | boolean \| undefined | false |  |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | optional |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| value / defaultValue | string | optional |
| items | TabItem[] | required |
| onValueChange | (value: string) => void | optional |
| variant | default \| line \| ghost | default |
| selectedStyle | default \| ghost \| none | default |
| indicator | auto \| top \| bottom \| start \| end \| none | auto |
| iconPosition | start \| end \| top \| bottom | start |
| orientation | horizontal \| vertical | horizontal |
| size | sm \| md \| lg | sm |
| fullWidth | boolean | false |
| TabItem.icon | ReactNode (decorative) | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
