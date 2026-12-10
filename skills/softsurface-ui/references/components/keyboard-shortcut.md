# Keyboard Shortcut

Semantic keyboard shortcut keys with neutral recessed styling.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add keyboard-shortcut
```

## Local imports and exports

```tsx
import { KeyboardShortcut } from "./components/ui/components/markdown/extensions/MarkdownStructure";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { KeyboardShortcut } from "./components/ui/components/markdown/extensions/MarkdownStructure";

export default function Example() {
  return (
    <>
      <KeyboardShortcut keys={["Ctrl", "K"]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer span

### KeyboardShortcut (KeyboardShortcutProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| keys | readonly string[] | required |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| keys | string[] | required |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
