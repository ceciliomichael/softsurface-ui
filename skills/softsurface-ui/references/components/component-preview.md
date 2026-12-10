# Component Preview

Trusted React component examples alongside their original source. No Markdown code is executed.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add component-preview button
```

## Local imports and exports

```tsx
import { ComponentPreview } from "./components/ui/components/markdown/extensions/MarkdownPreview";
```

Adjust paths to your configured directory. Load globals.css once.

### External dependencies

| Package | Version range | Kind |
| --- | --- | --- |
| @shikijs/langs | 4.6.0 | Runtime |
| @shikijs/themes | 4.6.0 | Runtime |
| shiki | ^4.6.0 | Runtime |

## Usage

```tsx
"use client";

import { ComponentPreview } from "./components/ui/components/markdown/extensions/MarkdownPreview";
import { Button } from "./components/ui/components/button/Button";

export default function Example() {
  return (
    <>
      <ComponentPreview preview={<Button>Save</Button>} code={"\u003cButton>Save\u003c/Button>"} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: Card container

### ComponentPreview (ComponentPreviewProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| preview | ReactNode | required |  |
| code | string \| undefined | optional |  |
| language | string \| undefined | "tsx" |  |
| variant | "outline" \| "default" \| "flat" \| "recessed" \| undefined | optional |  |
| background | string \| undefined | optional | A theme surface preset or a custom CSS color. Omit to retain the variant background. |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| preview | ReactNode | required |
| code | string | optional |
| language | string | tsx |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
