# SidebarDrawer

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add sidebar-drawer
```

## Local imports and exports

```tsx
import { SidebarDrawer } from "./components/ui/components/sidebar/SidebarDrawer";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### SidebarDrawer (SidebarDrawerProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| side | "left" \| "right" \| undefined | "left" |  |
| sidebarProps | Omit<SidebarProps, "children" \| "side" \| "collapsible"> \| undefined | optional |  |
| closeOnNavigate | boolean \| undefined | true |  |
| children | ReactNode | optional |  |
| description | string \| undefined | optional |  |
| className | string \| undefined | optional |  |
| title | string | required |  |
| open | boolean \| undefined | optional |  |
| defaultOpen | boolean \| undefined | false |  |
| onOpenChange | ((open: boolean) => void) \| undefined | optional |  |
| actions | ReactNode | optional |  |
| actionsAlign | "start" \| "center" \| "end" \| undefined | optional |  |
| busy | boolean \| undefined | optional |  |
| closeOnBackdrop | boolean \| undefined | optional |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
