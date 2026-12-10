# Markdown Video

Native video and audio controls with safe source URLs and responsive layout.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-video markdown-audio
```

## Local imports and exports

```tsx
import { MarkdownVideo } from "./components/ui/components/markdown/media/MarkdownMedia";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { MarkdownVideo } from "./components/ui/components/markdown/media/MarkdownMedia";
import { MarkdownAudio } from "./components/ui/components/markdown/media/MarkdownMedia";

export default function Example() {
  return (
    <>
      <MarkdownVideo src="/markdown-demo.webm" aria-label="Demo video" />
      <MarkdownAudio src="/markdown-demo.wav" aria-label="Demo audio" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native video

### MarkdownVideo (MarkdownVideoProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| src | string | required |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| src | string | required |
| poster | string | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
