# Markdown Tabs

Tabbed rich content using the existing Tabs component.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-tabs markdown
```

## Local imports and exports

```tsx
import { MarkdownTabs } from "./components/ui/components/markdown/extensions/MarkdownNavigation";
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

````tsx
"use client";

import { Markdown } from "./components/ui/components/markdown/Markdown";

export default function Example() {
  return (
    <>
      <Markdown content={"::::tabs[Installation]\n:::tab[pnpm]\n```bash\npnpm add example\n```\n:::\n:::tab[npm]\n```bash\nnpm install example\n```\n:::\n::::"} />
    </>
  );
}
````

## API reference

Native attributes, ref and customization target: Tabs container

### MarkdownTabs (MarkdownTabsProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string | required |  |
| items | TabItem[] | required |  |
| variant | "ghost" \| "default" \| "line" \| undefined | optional |  |
| selectedStyle | "ghost" \| "default" \| "none" \| undefined | optional |  |
| indicator | "start" \| "end" \| "top" \| "bottom" \| "none" \| "auto" \| undefined | optional |  |
| iconPosition | "start" \| "end" \| "top" \| "bottom" \| undefined | optional |  |
| orientation | "horizontal" \| "vertical" \| undefined | optional |  |
| size | ControlSize \| undefined | optional |  |
| fullWidth | boolean \| undefined | optional |  |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | optional |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| items | TabItem[] | required |
| variant | default \| line \| ghost | line |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
