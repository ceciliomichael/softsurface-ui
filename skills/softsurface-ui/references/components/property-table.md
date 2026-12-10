# Property Table

API and property references using Table, Badge and InlineCode.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add property-table
```

## Local imports and exports

```tsx
import { PropertyTable } from "./components/ui/components/markdown/extensions/MarkdownPreview";
```

Adjust paths to your configured directory. Load globals.css once.

### External dependencies

| Package | Version range | Kind |
| --- | --- | --- |
| @shikijs/langs | 4.6.0 | Runtime |
| @shikijs/themes | 4.6.0 | Runtime |
| shiki | ^4.6.0 | Runtime |

## Usage

```tsx
"use client";

import { PropertyTable } from "./components/ui/components/markdown/extensions/MarkdownPreview";

export default function Example() {
  return (
    <>
      <PropertyTable properties={[{"name":"content","type":"string","required":true,"description":"Markdown source"},{"name":"variant","type":"default | compact","defaultValue":"default","description":"Reading density"}]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native table

### PropertyTable (PropertyTableProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| properties | readonly MarkdownProperty[] | required |  |
| variant | "outline" \| "default" \| "flat" \| "striped" \| undefined | optional |  |
| caption | string \| undefined | optional |  |
| density | "default" \| "compact" \| undefined | optional |  |
| cellAlign | "start" \| "center" \| "end" \| undefined | optional |  |
| wrapperClassName | string \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| properties | MarkdownProperty[] | required |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
