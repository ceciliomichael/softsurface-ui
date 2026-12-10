# CodeLine

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add code-line
```

## Local imports and exports

```tsx
import { CodeLine } from "./components/ui/components/markdown/code/CodeBlock";
```

Adjust paths to your configured directory. Load globals.css once.

### External dependencies

| Package | Version range | Kind |
| --- | --- | --- |
| @shikijs/langs | 4.6.0 | Runtime |
| @shikijs/themes | 4.6.0 | Runtime |
| shiki | ^4.6.0 | Runtime |

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### CodeLine (CodeLineProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| number | number \| undefined | optional |  |
| tokens | HighlightToken[] | required |  |
| highlighted | boolean \| undefined | optional |  |
| diff | "added" \| "removed" \| undefined | optional |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
