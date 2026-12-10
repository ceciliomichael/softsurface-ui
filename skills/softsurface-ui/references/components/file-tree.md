# File Tree

Readable file trees with preserved whitespace and horizontal scrolling.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add file-tree
```

## Local imports and exports

```tsx
import { FileTree } from "./components/ui/components/markdown/extensions/MarkdownStructure";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { FileTree } from "./components/ui/components/markdown/extensions/MarkdownStructure";

export default function Example() {
  return (
    <>
      <FileTree tree={"src/\n├── components/\n│   └── Markdown.tsx\n└── App.tsx"} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native pre

### FileTree (FileTreeProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| tree | string | required |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| tree | string | required |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
