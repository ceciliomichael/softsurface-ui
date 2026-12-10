# SidebarToggle

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add sidebar-toggle
```

## Local imports and exports

```tsx
import { SidebarToggle } from "./components/ui/components/sidebar/Sidebar";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### SidebarToggle (SidebarToggleProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string \| undefined | optional |  |
| children | ReactNode | optional |  |
| size | ControlSize \| undefined | optional |  |
| variant | "primary" \| "secondary" \| "ghost" \| "destructive" \| "outline" \| "link" \| undefined | optional |  |
| ref | Ref<HTMLButtonElement> \| undefined | optional |  |
| shape | "default" \| "circle" \| undefined | optional | Circle preserves the square target size while rounding all visual states. |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
