# Markdown Image

Responsive images, figures and image previews. Remote media uses validated URLs.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-image
```

## Local imports and exports

```tsx
import { MarkdownImage } from "./components/ui/components/markdown/media/MarkdownMedia";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { MarkdownImage } from "./components/ui/components/markdown/media/MarkdownMedia";

export default function Example() {
  return (
    <>
      <MarkdownImage src="/markdown-preview.svg" alt="SoftSurfaceUI preview" preview />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native image, including the thumbnail when preview is enabled

### MarkdownImage (MarkdownImageProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| preview | boolean \| undefined | false |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| src / alt | string | required / empty |
| preview | boolean | false |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
