# Markdown List

Ordered, unordered, nested and task lists, definitions and linked footnotes.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-list markdown
```

## Local imports and exports

```tsx
import { MarkdownList } from "./components/ui/components/markdown/lists/MarkdownLists";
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
      <Markdown content={"1. First\n2. Second\n   - Nested item\n\n- [x] Complete\n- [ ] Pending\n\n:::definitions\n::term[Surface]\n::description[A visual container.]\n:::\n\nRead the note.[^1]\n\n[^1]: Supporting information."} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native ul or ol

### MarkdownList (MarkdownListProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| ordered | boolean \| undefined | optional |  |
| start | number \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| ordered | boolean | false |
| start | number | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
