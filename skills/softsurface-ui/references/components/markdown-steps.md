# Markdown Steps

Numbered steps and timelines for instructions and history.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-steps markdown
```

## Local imports and exports

```tsx
import { MarkdownSteps } from "./components/ui/components/markdown/extensions/MarkdownStructure";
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
      <Markdown content={"::::steps\n:::step[Install]\nCopy the source components.\n:::\n:::step[Render]\nDisplay Markdown using shared styles.\n:::\n::::"} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native ordered list

### MarkdownSteps (MarkdownStepsProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| items | readonly MarkdownStep[] | required |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| items | MarkdownStep[] | required |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
