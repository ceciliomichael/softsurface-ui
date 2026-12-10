# MarkdownAccordion

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-accordion
```

## Local imports and exports

```tsx
import { MarkdownAccordion } from "./components/ui/components/markdown/extensions/MarkdownNavigation";
```

Adjust paths to your configured directory. Load globals.css once.

### External dependencies

| Package | Version range | Kind |
| --- | --- | --- |
| @shikijs/langs | 4.6.0 | Runtime |
| @shikijs/themes | 4.6.0 | Runtime |
| react-markdown | ^10.1.0 | Runtime |
| shiki | ^4.6.0 | Runtime |

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### MarkdownAccordion (MarkdownAccordionProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| items | AccordionItem[] | required |  |
| variant | "default" \| "separated" \| "flush" \| undefined | optional |  |
| indicatorPosition | "start" \| "end" \| undefined | optional |  |
| value | string[] \| undefined | optional |  |
| defaultValue | string[] \| undefined | optional |  |
| onValueChange | ((value: string[]) => void) \| undefined | optional |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
