# Breadcrumb

Show the current location in a page hierarchy with customizable links, separators, icons and collapsed navigation.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add breadcrumb
```

## Local imports and exports

```tsx
import { Breadcrumb } from "./components/ui/components/breadcrumb/Breadcrumb";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Breadcrumb } from "./components/ui/components/breadcrumb/Breadcrumb";

export default function Example() {
  return (
    <>
      <Breadcrumb items={[{ label: "Projects", href: "/projects" }, { label: "Atlas Commerce" }]} />
    </>
  );
}
```

## Variants and customization

Combine appearance, underline, size, icons and separator independently. A custom separator overrides the preset. Dropdown collapse keeps hidden ancestor links navigable; renderLink can render a router link when it forwards the supplied anchor props and ref.

```tsx
"use client";

import { Breadcrumb } from "./components/ui/components/breadcrumb/Breadcrumb";

export default function Example() {
  return (
    <>
      <Breadcrumb variant="soft" underline="none" separatorStyle="slash" size="md" maxItems={3} collapseMode="dropdown" items={[{label:"Home",href:"/"},{label:"Projects",href:"/projects"},{label:"Atlas",href:"/projects/atlas"},{label:"Settings"}]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: nav

### Breadcrumb (BreadcrumbProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| items | BreadcrumbItem[] | required |  |
| label | string \| undefined | "Breadcrumb" |  |
| variant | "ghost" \| "outline" \| "default" \| "soft" \| undefined | "default" |  |
| underline | "none" \| "hover" \| "always" \| undefined | "none" |  |
| size | ControlSize \| undefined | "md" |  |
| separatorStyle | "none" \| "chevron" \| "slash" \| "dot" \| undefined | "chevron" |  |
| separator | ReactNode | optional |  |
| maxItems | number \| undefined | optional |  |
| collapseMode | "dropdown" \| "ellipsis" \| undefined | "ellipsis" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| items | BreadcrumbItem[] | required |
| label | string | Breadcrumb |
| variant | default \| ghost \| outline \| soft | default |
| underline | none \| hover \| always | none |
| size | sm \| md \| lg | md |
| separatorStyle | chevron \| slash \| dot \| none | chevron |
| separator | ReactNode | Chevron |
| maxItems | number | all (minimum 3 when provided) |
| collapseMode | ellipsis \| dropdown | ellipsis |
| BreadcrumbItem.icon | ReactNode (decorative) | optional |
| BreadcrumbItem.renderLink | (props: MenuLinkProps) => ReactNode | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
