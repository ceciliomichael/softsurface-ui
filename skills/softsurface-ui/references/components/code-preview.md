# CodePreview

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add code-preview
```

## Local imports and exports

```tsx
import { CodePreview } from "./components/ui/components/markdown/code/CodeBlock";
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

### CodePreview (CodePreviewProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| preview | ReactNode | required |  |
| code | string | required |  |
| language | string \| undefined | optional |  |
| filename | string \| undefined | optional |  |
| lineNumbers | boolean \| undefined | optional |  |
| highlightLines | readonly number[] \| undefined | optional |  |
| diff | boolean \| undefined | optional |  |
| wrap | boolean \| undefined | optional |  |
| showHeader | boolean \| undefined | optional |  |
| copy | boolean \| undefined | optional |  |
| highlight | boolean \| undefined | optional |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
