# Markdown Heading

All six heading levels, inline text, anchors, links, code and semantic formatting.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-heading markdown
```

## Local imports and exports

```tsx
import { MarkdownHeading } from "./components/ui/components/markdown/typography/MarkdownTypography";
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
      <Markdown content={"# Heading 1\n## Heading 2\n### Heading 3\n#### Heading 4\n##### Heading 5\n###### Heading 6\n\nA paragraph with **strong**, *emphasis*, ***both***, ~~deleted~~, `inline code`, and [a link](https://example.com).\n\n:highlight[Highlight] :underline[Underline] H:sub[2]O x:sup[2] :abbr[UI]{title=\"User interface\"} :kbd[Ctrl+K]\n\n---"} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native heading

### MarkdownHeading (MarkdownHeadingProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| level | 2 \| 1 \| 3 \| 4 \| 5 \| 6 \| undefined | 2 |  |
| anchor | boolean \| undefined | true |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| level | 1 \| 2 \| 3 \| 4 \| 5 \| 6 | 2 |
| anchor | boolean | true |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
