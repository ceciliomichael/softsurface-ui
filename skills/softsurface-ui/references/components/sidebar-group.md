# SidebarGroup

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add sidebar-group
```

## Local imports and exports

```tsx
import { SidebarGroup } from "./components/ui/components/sidebar/SidebarGroup";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### SidebarGroup (SidebarGroupProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| children | ReactNode | optional |  |
| label | string \| undefined | optional |  |
| icon | ReactNode | optional |  |
| trailing | ReactNode | optional |  |
| collapsible | boolean \| undefined | false |  |
| active | boolean \| undefined | false |  |
| dividerAfter | boolean \| undefined | false |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | true |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
