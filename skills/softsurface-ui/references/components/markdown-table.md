# Markdown Table

Render GFM tables with native structure, per-column alignment and shared Table variants.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-table markdown
```

## Local imports and exports

```tsx
import { MarkdownTable } from "./components/ui/components/markdown/tables/MarkdownTable";
```

Adjust paths to your configured directory. Load globals.css once.

### External dependencies

| Package | Version range | Kind |
| --- | --- | --- |
| @shikijs/langs | 4.6.0 | Runtime |
| @shikijs/themes | 4.6.0 | Runtime |
| @types/hast | ^3.0.5 | Development |
| @types/katex | ^0.16.8 | Development |
| katex | ^0.19.1 | Runtime |
| react-markdown | ^10.1.0 | Runtime |
| remark-directive | ^4.0.0 | Runtime |
| remark-gfm | ^4.0.1 | Runtime |
| remark-math | ^6.0.0 | Runtime |
| shiki | ^4.6.0 | Runtime |

## Usage

```tsx
"use client";

import { Markdown } from "./components/ui/components/markdown/Markdown";

export default function Example() {
  return (
    <>
      <Markdown content={"| Component | Category | Count |\n| :--- | :---: | ---: |\n| **Button** | Actions | 6 |\n| `Input` | Forms | 3 |"} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Markdown } from "./components/ui/components/markdown/Markdown";

export default function Example() {
  return (
    <>
      <Markdown content={"| A | B |\n| --- | --- |\n| 1 | 2 |"} tableOptions={{ variant: "striped", density: "compact" }} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native table

### MarkdownTable (MarkdownTableProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| columns | ReactNode[] | required |  |
| children | ReactNode | required |  |
| caption | string \| undefined | optional |  |
| wrapperClassName | string \| undefined | optional |  |
| variant | "outline" \| "default" \| "flat" \| "striped" \| undefined | optional |  |
| density | "default" \| "compact" \| undefined | "compact" |  |
| cellAlign | "start" \| "center" \| "end" \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| variant | default \| striped \| outline \| flat | default |
| density | default \| compact | compact |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
