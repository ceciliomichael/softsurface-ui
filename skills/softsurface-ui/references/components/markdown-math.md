# Markdown Math

Inline and display equations rendered lazily with KaTeX. Invalid input remains readable.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-math markdown
```

## Local imports and exports

```tsx
import { MarkdownMath } from "./components/ui/components/markdown/math/MarkdownMath";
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
      <Markdown content={"Inline: $a^2+b^2=c^2$.\n\n$$\n\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\n$$"} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer math span

### MarkdownMath (MarkdownMathProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| expression | string | required |  |
| display | boolean \| undefined | false |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| expression | string | required |
| display | boolean | false |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
