# Markdown Callout

Static GitHub-style alerts and ordinary blockquotes using the shared Alert component.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-callout markdown
```

## Local imports and exports

```tsx
import { MarkdownCallout } from "./components/ui/components/markdown/callouts/MarkdownCallout";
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
      <Markdown content={"> A normal quotation.\n\n> [!NOTE]\n> Useful context.\n\n> [!TIP]\n> Reuse an existing component.\n\n> [!IMPORTANT]\n> Keep APIs consistent.\n\n> [!WARNING]\n> Review changes before updating.\n\n> [!CAUTION]\n> This action can remove data."} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Alert surface

### MarkdownCallout (MarkdownCalloutProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| type | MarkdownCalloutType \| undefined | "note" |  |
| title | string \| undefined | optional |  |
| children | ReactNode | optional |  |
| variant | "outline" \| "soft" \| "solid" \| undefined | optional |  |
| icon | ReactNode | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| type | note \| tip \| important \| warning \| caution | note |
| title | string | type name |
| variant | soft \| outline \| solid | soft |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
