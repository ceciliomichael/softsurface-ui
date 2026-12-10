# Sidebar

Compose grouped application navigation with independent surface, collapse, alignment and mobile overlay behavior.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add sidebar sidebar-header sidebar-brand sidebar-toggle sidebar-content sidebar-group sidebar-item sidebar-footer avatar badge sidebar-drawer
```

## Local imports and exports

```tsx
import { Sidebar } from "./components/ui/components/sidebar/Sidebar";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { Sidebar } from "./components/ui/components/sidebar/Sidebar";
import { SidebarHeader } from "./components/ui/components/sidebar/Sidebar";
import { SidebarBrand } from "./components/ui/components/sidebar/Sidebar";
import { SidebarToggle } from "./components/ui/components/sidebar/Sidebar";
import { SidebarContent } from "./components/ui/components/sidebar/Sidebar";
import { SidebarGroup } from "./components/ui/components/sidebar/SidebarGroup";
import { SidebarItem } from "./components/ui/components/sidebar/SidebarItem";
import { SidebarFooter } from "./components/ui/components/sidebar/Sidebar";
import { Avatar } from "./components/ui/components/avatar/Avatar";
import { LuLayers, LuHouse, LuInbox, LuSettings, LuUsers } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <div style={{ display: "flex", height: 360 }}>
        <Sidebar collapsible="icon" width={240}>
          <SidebarHeader><SidebarBrand icon={<LuLayers />} trailing={<SidebarToggle />}>Workspace</SidebarBrand></SidebarHeader>
          <SidebarContent aria-label="Workspace navigation">
            <SidebarGroup label="General" dividerAfter>
              <SidebarItem href="/dashboard" icon={<LuHouse />} active>Dashboard</SidebarItem>
              <SidebarItem href="/inbox" icon={<LuInbox />} badge={4}>Inbox</SidebarItem>
            </SidebarGroup>
            <SidebarGroup label="Management" icon={<LuSettings />} collapsible>
              <SidebarItem href="/settings" icon={<LuSettings />}>Settings</SidebarItem>
              <SidebarItem href="/members" icon={<LuUsers />}>Members</SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter collapsedContent={<Avatar name="Alex Morgan" size="sm" />}>Alex Morgan</SidebarFooter>
        </Sidebar>
        <main style={{ flex: 1, minWidth: 0, padding: 16 }}>Workspace content</main>
      </div>
    </>
  );
}
```

## Variants and customization

Icon collapse clips fixed-width content and keeps centered tiles. Group dividers remain, and expandable groups become flyouts. Offcanvas mode needs an external controlled toggle to reopen. SidebarDrawer is the mobile presentation; applications choose when to render it. Use label for rich item children, and keep item slots noninteractive.

```tsx
"use client";

import { Sidebar } from "./components/ui/components/sidebar/Sidebar";
import { SidebarHeader } from "./components/ui/components/sidebar/Sidebar";
import { SidebarBrand } from "./components/ui/components/sidebar/Sidebar";
import { SidebarToggle } from "./components/ui/components/sidebar/Sidebar";
import { SidebarContent } from "./components/ui/components/sidebar/Sidebar";
import { SidebarGroup } from "./components/ui/components/sidebar/SidebarGroup";
import { SidebarItem } from "./components/ui/components/sidebar/SidebarItem";
import { Badge } from "./components/ui/components/badge/Badge";
import { SidebarFooter } from "./components/ui/components/sidebar/Sidebar";
import { Avatar } from "./components/ui/components/avatar/Avatar";
import { SidebarDrawer } from "./components/ui/components/sidebar/SidebarDrawer";
import { LuHouse, LuFolder, LuInbox, LuSettings, LuUsers } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <div style={{ display: "flex", height: 360 }}>
        <Sidebar variant="floating" collapsible="icon" width={240} collapsedWidth={64} margin={12} padding={8} tileSize={36} itemGap={4} iconSize={18} itemRadius={8}>
          <SidebarHeader><SidebarBrand icon={<img src="/favicon.ico" alt="" />} description="Personal workspace" trailing={<SidebarToggle />}>Workspace</SidebarBrand></SidebarHeader>
          <SidebarContent aria-label="Workspace navigation">
            <SidebarGroup dividerAfter>
              <SidebarItem icon={<LuHouse />} active>Dashboard</SidebarItem>
            </SidebarGroup>
            <SidebarGroup label="General" dividerAfter>
              <SidebarItem icon={<LuFolder />}>Projects</SidebarItem>
              <SidebarItem icon={<LuInbox />} badge={<Badge>4</Badge>}>Inbox</SidebarItem>
            </SidebarGroup>
            <SidebarGroup label="Management" icon={<LuSettings />} collapsible defaultOpen>
              <SidebarItem icon={<LuUsers />} description="Manage access">Members</SidebarItem>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter collapsedContent={<Avatar name="Alex Morgan" size="sm" />}>Alex Morgan</SidebarFooter>
        </Sidebar>
        <main style={{ flex: 1, minWidth: 0 }}>Content</main>
      </div>
      <Sidebar variant="inset" side="right" collapsible="none">
        <SidebarContent>
          <SidebarItem href="/overview" active>Overview</SidebarItem>
          <SidebarItem badge={4}>Inbox</SidebarItem>
          <SidebarItem disabled>Unavailable</SidebarItem>
        </SidebarContent>
      </Sidebar>
      <SidebarDrawer title="Mobile navigation" sidebarProps={{ width: 280 }}>
        <SidebarContent><SidebarItem href="/projects">Projects</SidebarItem></SidebarContent>
      </SidebarDrawer>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: native aside (SidebarItem targets the actual link or button; SidebarDrawer targets the native dialog)

### Sidebar (SidebarProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| children | ReactNode | optional |  |
| label | string \| undefined | "Sidebar" |  |
| variant | "default" \| "floating" \| "inset" \| undefined | "default" |  |
| side | "left" \| "right" \| undefined | "left" |  |
| collapsible | "none" \| "icon" \| "offcanvas" \| undefined | "none" |  |
| collapsed | boolean \| undefined | optional |  |
| defaultCollapsed | boolean \| undefined | false |  |
| onCollapsedChange | ((collapsed: boolean) => void) \| undefined | optional |  |
| width | Length \| undefined | optional |  |
| collapsedWidth | Length \| undefined | optional |  |
| margin | Length \| undefined | optional |  |
| padding | Length \| undefined | optional |  |
| itemGap | Length \| undefined | optional |  |
| iconSize | Length \| undefined | optional |  |
| itemRadius | Length \| undefined | optional |  |
| tileSize | Length \| undefined | optional |  |
| size | ControlSize \| undefined | "md" |  |
| background | string \| undefined | optional |  |
| border | boolean \| undefined | variant === "default" |  |
| collapsedActiveStyle | "tile" \| "indicator" \| undefined | "tile" |  |
| collapsedLabelMode | "hidden" \| "tooltip" \| undefined | "tooltip" |  |
| justifyCollapsedItems | "start" \| "center" \| "end" \| undefined | "center" |  |
| onItemActivate | (() => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| variant | default \| floating \| inset | default |
| side | left \| right | left |
| collapsible | none \| icon \| offcanvas | none |
| collapsed / defaultCollapsed | boolean | false |
| onCollapsedChange | (collapsed: boolean) => void | optional |
| label | string | Sidebar |
| children | ReactNode | optional |
| width / collapsedWidth | number \| CSS length | 240 / 56 |
| margin / padding / itemGap | number \| CSS length | 12 / 8 / 4 |
| size | sm \| md \| lg | md |
| tileSize / iconSize / itemRadius | number \| CSS length | 36 / 18 / control radius |
| background | Card surface preset \| CSS color | variant default |
| border | boolean | true for default |
| collapsedActiveStyle | tile \| indicator | tile |
| collapsedLabelMode | tooltip \| hidden | tooltip |
| justifyCollapsedItems | start \| center \| end | center |
| SidebarBrand | children, icon, description, trailing | optional icon (SVG, image or React node) |
| SidebarGroup | label, icon, trailing, collapsible, open, defaultOpen, onOpenChange, dividerAfter, active | optional |
| SidebarItem | href, icon, collapsedIcon, description, badge, trailing, active, disabled, label | optional |
| SidebarHeader / SidebarFooter | collapsedContent, keepVisible | optional |
| SidebarDrawer | Drawer state, side, sidebarProps, closeOnNavigate | true |
| SidebarToggle / useSidebar | Contextual control and state hook | inside Sidebar |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
