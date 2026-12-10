# MarkdownTaskListItem

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add markdown-task-list-item
```

## Local imports and exports

```tsx
import { MarkdownTaskListItem } from "./components/ui/components/markdown/lists/MarkdownLists";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### MarkdownTaskListItem (MarkdownTaskListItemProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| checked | boolean | required |  |
| taskLabel | string \| undefined | optional |  |
| onCheckedChange | ((checked: boolean) => void) \| undefined | optional |  |
| children | ReactNode | optional |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
