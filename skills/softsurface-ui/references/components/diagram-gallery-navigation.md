# DiagramGalleryNavigation

Source-copy registry entry. See the exported declarations and related component documentation.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram-gallery-navigation
```

## Local imports and exports

```tsx
import { DiagramGalleryNavigation } from "./components/ui/components/diagram/DiagramGallery";
```

Adjust paths to your configured directory. Load globals.css once.

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### DiagramGalleryNavigation (DiagramGalleryNavigationProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| entries | readonly GalleryDiagram[] | required |  |
| activeId | string | required |  |
| onSelect | (id: string) => void | required |  |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
