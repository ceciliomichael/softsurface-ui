# SidebarFooter

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add sidebar-footer
```

## Local imports and exports

```tsx
import { SidebarFooter } from "./components/ui/components/sidebar/Sidebar";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### SidebarFooter (SidebarSectionProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| children | ReactNode | optional |  |
| collapsedContent | ReactNode | optional | Optional icon-rail content, e.g. a workspace selector or avatar. |
| keepVisible | boolean \| undefined | optional | Keep custom content mounted and visible in both layouts. |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
