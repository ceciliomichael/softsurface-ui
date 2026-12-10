# SidebarItem

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add sidebar-item
```

## Local imports and exports

```tsx
import { SidebarItem } from "./components/ui/components/sidebar/SidebarItem";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### SidebarItem (SidebarItemProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| href | string \| undefined | conditional |  |
| children | ReactNode | required |  |
| label | string \| undefined | optional |  |
| icon | ReactNode | optional |  |
| collapsedIcon | ReactNode | optional |  |
| description | ReactNode | optional |  |
| badge | ReactNode | optional |  |
| trailing | ReactNode | optional |  |
| active | boolean \| undefined | optional |  |
| disabled | boolean \| undefined | optional |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
