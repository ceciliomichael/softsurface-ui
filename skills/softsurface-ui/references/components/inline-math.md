# InlineMath

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add inline-math
```

## Local imports and exports

```tsx
import { InlineMath } from "./components/ui/components/markdown/math/MarkdownMath";
```

Adjust paths to your configured directory. Load globals.css once.

### External dependencies

| Package | Version range | Kind |
| --- | --- | --- |
| @types/katex | ^0.16.8 | Development |
| katex | ^0.19.1 | Runtime |

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### InlineMath (InlineMathProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| expression | string | required |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
