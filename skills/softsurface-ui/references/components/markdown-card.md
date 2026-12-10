# Markdown Card

Cards, card groups and inline badges built on the existing surfaces.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-card markdown
```

## Local imports and exports

```tsx
import { MarkdownCard } from "./components/ui/components/markdown/extensions/MarkdownStructure";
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
      <Markdown content={"::::cards\n:::card[Components]\nReusable controls.\n:::\n:::card[Documentation]\nLive examples.\n:::\n::::\n\n:badge[Stable]{tone=success}"} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: Card container

### MarkdownCard (MarkdownCardProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| variant | "outline" \| "default" \| "flat" \| "recessed" \| undefined | optional |  |
| background | string \| undefined | optional | A theme surface preset or a custom CSS color. Omit to retain the variant background. |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| variant | Card variant | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
