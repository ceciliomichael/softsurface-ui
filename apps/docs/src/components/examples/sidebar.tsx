"use client";

import { useState, type ReactNode } from "react";
import {
  Avatar,
  Button,
  Checkbox,
  Dropdown,
  FormField,
  Slider,
  Badge,
  Sidebar,
  SidebarBrand,
  SidebarContent,
  SidebarDrawer,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarToggle,
  type SidebarProps,
} from "../../../../../packages/ui/src";
import {
  LuCalendar,
  LuFolder,
  LuHouse,
  LuInbox,
  LuLayers,
  LuSettings,
  LuUsers,
  LuChevronRight,
} from "react-icons/lu";
import type { ComponentExample } from "./types";
import type { CustomizationExamples } from "./customizationTypes";

const links = [
  { label: "Dashboard", icon: <LuHouse /> },
  { label: "Projects", icon: <LuFolder /> },
  { label: "Inbox", icon: <LuInbox />, badge: 4 },
  { label: "Calendar", icon: <LuCalendar /> },
];

function Navigation({
  active,
  onChange,
  grouped = true,
  itemIcons = true,
  groupIcons = true,
  groupCollapse = true,
  dividers = true,
  counts = true,
  descriptions = false,
  trailing = false,
  disabled = true,
}: {
  active: string;
  onChange: (value: string) => void;
  grouped?: boolean;
  itemIcons?: boolean;
  groupIcons?: boolean;
  groupCollapse?: boolean;
  dividers?: boolean;
  counts?: boolean;
  descriptions?: boolean;
  trailing?: boolean;
  disabled?: boolean;
}) {
  const items = links.map((item) => (
    <SidebarItem
      key={item.label}
      icon={itemIcons ? item.icon : undefined}
      badge={counts ? item.badge : undefined}
      description={
        descriptions ? "Manage " + item.label.toLowerCase() : undefined
      }
      trailing={trailing ? <LuChevronRight /> : undefined}
      active={active === item.label}
      onClick={() => onChange(item.label)}
    >
      {item.label}
    </SidebarItem>
  ));
  const management = (
    <>
      <SidebarItem
        icon={itemIcons ? <LuSettings /> : undefined}
        active={active === "Settings"}
        onClick={() => onChange("Settings")}
      >
        Settings
      </SidebarItem>
      <SidebarItem
        icon={itemIcons ? <LuUsers /> : undefined}
        active={active === "Members"}
        onClick={() => onChange("Members")}
      >
        Members
      </SidebarItem>
      <SidebarItem
        disabled={disabled}
        active={active === "Permissions"}
        onClick={() => onChange("Permissions")}
      >
        Permissions
      </SidebarItem>
    </>
  );
  const [dashboard, ...destinations] = items;
  return (
    <SidebarContent aria-label="Workspace navigation">
      {grouped ? (
        <>
          <SidebarGroup dividerAfter={dividers}>{dashboard}</SidebarGroup>
          <SidebarGroup
            label="General"
            icon={groupIcons ? <LuFolder /> : undefined}
            dividerAfter={dividers}
          >
            {destinations}
          </SidebarGroup>
          <SidebarGroup
            label="Management"
            icon={groupIcons ? <LuSettings /> : undefined}
            collapsible={groupCollapse}
            active={["Settings", "Members", "Permissions"].includes(active)}
          >
            {management}
          </SidebarGroup>
        </>
      ) : (
        <>
          {items}
          {management}
        </>
      )}
    </SidebarContent>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: 390,
        minWidth: 0,
        borderRadius: "var(--ss-card-radius)",
        background: "var(--ss-panel-2)",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

function SidebarPreview() {
  const [active, setActive] = useState("Dashboard");
  return (
    <Frame>
      <Sidebar collapsible="icon" label="Example sidebar" width={216}>
        <SidebarHeader>
          <SidebarBrand icon={<LuLayers />} trailing={<SidebarToggle />}>
            Workspace
          </SidebarBrand>
        </SidebarHeader>
        <Navigation active={active} onChange={setActive} />
        <SidebarFooter
          collapsedContent={<Avatar size="sm" name="Alex Morgan" />}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar size="sm" name="Alex Morgan" />
            <span>Alex Morgan</span>
          </div>
        </SidebarFooter>
      </Sidebar>
      <div
        style={{ flex: 1, minWidth: 0, padding: 12, overflowWrap: "anywhere" }}
      >
        <strong>{active}</strong>
        <p style={{ color: "var(--ss-muted)", fontSize: 12 }}>
          Your workspace content.
        </p>
      </div>
    </Frame>
  );
}

function SidebarVariants() {
  const [variant, setVariant] =
    useState<NonNullable<SidebarProps["variant"]>>("floating");
  const [collapsible, setCollapsible] =
    useState<NonNullable<SidebarProps["collapsible"]>>("icon");
  const [side, setSide] = useState<NonNullable<SidebarProps["side"]>>("left");
  const [size, setSize] = useState<NonNullable<SidebarProps["size"]>>("md");
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Dashboard");
  const [tile, setTile] =
    useState<NonNullable<SidebarProps["collapsedActiveStyle"]>>("tile");
  const [labelMode, setLabelMode] =
    useState<NonNullable<SidebarProps["collapsedLabelMode"]>>("tooltip");
  const [justify, setJustify] =
    useState<NonNullable<SidebarProps["justifyCollapsedItems"]>>("center");
  const [background, setBackground] = useState("default");
  const [border, setBorder] = useState(false);
  const [width, setWidth] = useState(216);
  const [railWidth, setRailWidth] = useState(64);
  const [margin, setMargin] = useState(12);
  const [padding, setPadding] = useState(8);
  const [gap, setGap] = useState(4);
  const [iconSize, setIconSize] = useState(18);
  const [tileSize, setTileSize] = useState(36);
  const [radius, setRadius] = useState(8);
  const [grouped, setGrouped] = useState(true);
  const [itemIcons, setItemIcons] = useState(true);
  const [groupIcons, setGroupIcons] = useState(true);
  const [groupCollapse, setGroupCollapse] = useState(true);
  const [dividers, setDividers] = useState(true);
  const [counts, setCounts] = useState(true);
  const [descriptions, setDescriptions] = useState(false);
  const [trailing, setTrailing] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [header, setHeader] = useState(true);
  const [brandIcon, setBrandIcon] = useState("icon");
  const [brandDescription, setBrandDescription] = useState(false);
  const [footer, setFooter] = useState(true);
  const [closeOnNavigate, setCloseOnNavigate] = useState(true);
  const navigationProps = {
    active,
    onChange: setActive,
    grouped,
    itemIcons,
    groupIcons,
    groupCollapse,
    dividers,
    counts,
    descriptions,
    trailing,
    disabled,
  };
  const options = (values: readonly string[]) =>
    values.map((value) => ({ label: value, value }));
  return (
    <div className="example-stack" style={{ width: "100%", minWidth: 0 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 142px), 1fr))",
          gap: 8,
        }}
      >
        <FormField label="Variant" htmlFor="sidebar-variant">
          <Dropdown
            id="sidebar-variant"
            label="Sidebar variant"
            value={variant}
            options={options(["default", "floating", "inset"])}
            onValueChange={(value) => setVariant(value as typeof variant)}
          />
        </FormField>
        <FormField label="Collapse mode" htmlFor="sidebar-collapse">
          <Dropdown
            id="sidebar-collapse"
            label="Sidebar collapse mode"
            value={collapsible}
            options={options(["none", "icon", "offcanvas"])}
            onValueChange={(value) => {
              setCollapsible(value as typeof collapsible);
              setCollapsed(false);
            }}
          />
        </FormField>
        <FormField label="Side" htmlFor="sidebar-side">
          <Dropdown
            id="sidebar-side"
            label="Sidebar side"
            value={side}
            options={options(["left", "right"])}
            onValueChange={(value) => setSide(value as typeof side)}
          />
        </FormField>
        <FormField label="Size" htmlFor="sidebar-size">
          <Dropdown
            id="sidebar-size"
            label="Sidebar size"
            value={size}
            options={options(["sm", "md", "lg"])}
            onValueChange={(value) => {
              setSize(value as typeof size);
              setIconSize(value === "sm" ? 16 : value === "lg" ? 20 : 18);
              setTileSize(value === "sm" ? 30 : value === "lg" ? 44 : 36);
            }}
          />
        </FormField>
        <FormField label="Collapsed selection" htmlFor="sidebar-active-style">
          <Dropdown
            id="sidebar-active-style"
            label="Sidebar active style"
            value={tile}
            options={options(["tile", "indicator"])}
            onValueChange={(value) => setTile(value as typeof tile)}
          />
        </FormField>
        <FormField label="Collapsed labels" htmlFor="sidebar-labels">
          <Dropdown
            id="sidebar-labels"
            label="Collapsed labels"
            value={labelMode}
            options={options(["tooltip", "hidden"])}
            onValueChange={(value) => setLabelMode(value as typeof labelMode)}
          />
        </FormField>
        <FormField label="Rail alignment" htmlFor="sidebar-alignment">
          <Dropdown
            id="sidebar-alignment"
            label="Rail alignment"
            value={justify}
            options={options(["start", "center", "end"])}
            onValueChange={(value) => setJustify(value as typeof justify)}
          />
        </FormField>
        <FormField label="Background" htmlFor="sidebar-background">
          <Dropdown
            id="sidebar-background"
            label="Sidebar background"
            value={background}
            options={options([
              "default",
              "secondary",
              "transparent",
              "var(--ss-input)",
            ])}
            onValueChange={setBackground}
          />
        </FormField>
        <FormField label="Header icon" htmlFor="sidebar-brand-icon">
          <Dropdown
            id="sidebar-brand-icon"
            label="Header icon"
            value={brandIcon}
            options={options(["none", "icon", "image"])}
            onValueChange={setBrandIcon}
          />
        </FormField>
      </div>
      <div className="example-row">
        <Button
          size="sm"
          disabled={collapsible === "none"}
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? "Expand" : "Collapse"}
        </Button>
        <Button size="sm" onClick={() => setOpen(true)}>
          Open mobile sidebar
        </Button>
      </div>
      <Frame>
        <Sidebar
          label="Custom sidebar"
          variant={variant}
          side={side}
          size={size}
          collapsible={collapsible}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          collapsedActiveStyle={tile}
          width={width}
          collapsedWidth={railWidth}
          margin={margin}
          padding={padding}
          itemGap={gap}
          iconSize={iconSize}
          tileSize={tileSize}
          itemRadius={radius}
          background={background}
          border={border}
          collapsedLabelMode={labelMode}
          justifyCollapsedItems={justify}
        >
          {header && (
            <SidebarHeader>
              <SidebarBrand
                icon={
                  brandIcon === "icon" ? (
                    <LuLayers />
                  ) : brandIcon === "image" ? (
                    <img
                      alt=""
                      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23525252'/%3E%3Cpath d='M8 16 16 8l8 8-8 8z' fill='white'/%3E%3C/svg%3E"
                    />
                  ) : undefined
                }
                description={
                  brandDescription ? "Personal workspace" : undefined
                }
                trailing={<SidebarToggle />}
              >
                Workspace
              </SidebarBrand>
            </SidebarHeader>
          )}
          <Navigation {...navigationProps} />
          {footer && (
            <SidebarFooter
              collapsedContent={<Avatar name="Alex Morgan" size="sm" />}
            >
              <SidebarItem
                icon={itemIcons ? <LuUsers /> : undefined}
                description="Personal workspace"
                trailing={<LuChevronRight />}
              >
                Alex Morgan
              </SidebarItem>
            </SidebarFooter>
          )}
        </Sidebar>
        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: 12,
            overflowWrap: "anywhere",
          }}
        >
          <strong>{active}</strong>
          <p style={{ color: "var(--ss-muted)", fontSize: 12 }}>
            Try the layout controls above.
          </p>
        </div>
      </Frame>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 145px), 1fr))",
          gap: 12,
        }}
      >
        <Slider
          label="Width"
          min={160}
          max={320}
          value={width}
          onValueChange={setWidth}
        />
        <Slider
          label="Rail width"
          min={48}
          max={96}
          value={railWidth}
          onValueChange={setRailWidth}
        />
        <Slider
          label="Floating margin"
          min={0}
          max={24}
          value={margin}
          onValueChange={setMargin}
        />
        <Slider
          label="Padding"
          min={4}
          max={16}
          value={padding}
          onValueChange={setPadding}
        />
        <Slider
          label="Item gap"
          min={0}
          max={12}
          value={gap}
          onValueChange={setGap}
        />
        <Slider
          label="Icon size"
          min={12}
          max={24}
          value={iconSize}
          onValueChange={setIconSize}
        />
        <Slider
          label="Tile size"
          min={28}
          max={48}
          value={tileSize}
          onValueChange={setTileSize}
        />
        <Slider
          label="Item radius"
          min={0}
          max={18}
          value={radius}
          onValueChange={setRadius}
        />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Checkbox label="Border" checked={border} onCheckedChange={setBorder} />
        <Checkbox
          label="Groups"
          checked={grouped}
          onCheckedChange={setGrouped}
        />
        <Checkbox
          label="Item icons"
          checked={itemIcons}
          onCheckedChange={setItemIcons}
        />
        <Checkbox
          label="Group icons"
          checked={groupIcons}
          onCheckedChange={setGroupIcons}
          disabled={!grouped}
        />
        <Checkbox
          label="Collapsible groups"
          checked={groupCollapse}
          onCheckedChange={setGroupCollapse}
          disabled={!grouped}
        />
        <Checkbox
          label="Group dividers"
          checked={dividers}
          onCheckedChange={setDividers}
          disabled={!grouped}
        />
        <Checkbox
          label="Count badges"
          checked={counts}
          onCheckedChange={setCounts}
        />
        <Checkbox
          label="Descriptions"
          checked={descriptions}
          onCheckedChange={setDescriptions}
        />
        <Checkbox
          label="Trailing icons"
          checked={trailing}
          onCheckedChange={setTrailing}
        />
        <Checkbox
          label="Disabled item"
          checked={disabled}
          onCheckedChange={setDisabled}
        />
        <Checkbox label="Header" checked={header} onCheckedChange={setHeader} />
        <Checkbox
          label="Header description"
          checked={brandDescription}
          onCheckedChange={setBrandDescription}
          disabled={!header}
        />
        <Checkbox label="Footer" checked={footer} onCheckedChange={setFooter} />
        <Checkbox
          label="Close mobile on navigation"
          checked={closeOnNavigate}
          onCheckedChange={setCloseOnNavigate}
        />
      </div>
      <SidebarDrawer
        title="Mobile navigation"
        open={open}
        onOpenChange={setOpen}
        side={side}
        closeOnNavigate={closeOnNavigate}
        sidebarProps={{ width: 280 }}
      >
        <Navigation {...navigationProps} />
      </SidebarDrawer>
    </div>
  );
}

export const sidebarExamples: ComponentExample[] = [
  {
    id: "sidebar",
    name: "Sidebar",
    group: "Navigation",
    description:
      "Compose grouped application navigation with independent surface, collapse, alignment and mobile overlay behavior.",
    Preview: SidebarPreview,
    code: `<div style={{ display: "flex", height: 360 }}>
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
</div>`,
    api: [
      ["variant", "default | floating | inset", "default"],
      ["side", "left | right", "left"],
      ["collapsible", "none | icon | offcanvas", "none"],
      ["collapsed / defaultCollapsed", "boolean", "false"],
      ["onCollapsedChange", "(collapsed: boolean) => void", "optional"],
      ["label", "string", "Sidebar"],
      ["children", "ReactNode", "optional"],
    ],
  },
];

export const sidebarCustomizations: CustomizationExamples = {
  sidebar: {
    Preview: SidebarVariants,
    code: `<div style={{ display: "flex", height: 360 }}>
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
</SidebarDrawer>`,
    api: [
      ["width / collapsedWidth", "number | CSS length", "240 / 56"],
      ["margin / padding / itemGap", "number | CSS length", "12 / 8 / 4"],
      ["size", "sm | md | lg", "md"],
      [
        "tileSize / iconSize / itemRadius",
        "number | CSS length",
        "36 / 18 / control radius",
      ],
      ["background", "Card surface preset | CSS color", "variant default"],
      ["border", "boolean", "true for default"],
      ["collapsedActiveStyle", "tile | indicator", "tile"],
      ["collapsedLabelMode", "tooltip | hidden", "tooltip"],
      ["justifyCollapsedItems", "start | center | end", "center"],
      [
        "SidebarBrand",
        "children, icon, description, trailing",
        "optional icon (SVG, image or React node)",
      ],
      [
        "SidebarGroup",
        "label, icon, trailing, collapsible, open, defaultOpen, onOpenChange, dividerAfter, active",
        "optional",
      ],
      [
        "SidebarItem",
        "href, icon, collapsedIcon, description, badge, trailing, active, disabled, label",
        "optional",
      ],
      [
        "SidebarHeader / SidebarFooter",
        "collapsedContent, keepVisible",
        "optional",
      ],
      [
        "SidebarDrawer",
        "Drawer state, side, sidebarProps, closeOnNavigate",
        "true",
      ],
      [
        "SidebarToggle / useSidebar",
        "Contextual control and state hook",
        "inside Sidebar",
      ],
    ],
    note: "Icon collapse clips fixed-width content and keeps centered tiles. Group dividers remain, and expandable groups become flyouts. Offcanvas mode needs an external controlled toggle to reopen. SidebarDrawer is the mobile presentation; applications choose when to render it. Use label for rich item children, and keep item slots noninteractive.",
  },
};
