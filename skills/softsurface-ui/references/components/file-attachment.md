# File Attachment

Download links and caller-supplied rich link metadata using shared cards.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add file-attachment link-preview
```

## Local imports and exports

```tsx
import { FileAttachment } from "./components/ui/components/markdown/media/MarkdownMedia";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { FileAttachment } from "./components/ui/components/markdown/media/MarkdownMedia";
import { LinkPreview } from "./components/ui/components/markdown/media/MarkdownMedia";

export default function Example() {
  return (
    <>
      <FileAttachment href="/markdown-preview.svg" filename="Preview.svg" description="SVG image" />
      <LinkPreview href="https://example.com" title="Example documentation" description="A caller-supplied description." />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### FileAttachment (FileAttachmentProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| href | string | required |  |
| filename | string | required |  |
| description | string \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| href | string | required |
| filename | string | required |
| description | string | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
