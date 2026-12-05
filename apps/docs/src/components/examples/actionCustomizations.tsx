"use client";
import { useState } from "react";
import {
  LuWorkflow,
  LuTarget,
  LuDatabase,
  LuActivity,
  LuPlus,
  LuBold,
  LuItalic,
  LuHouse,
  LuFolder,
  LuSettings,
} from "react-icons/lu";
import {
  Tabs,
  Button,
  IconButton,
  ButtonGroup,
  Toggle,
  ToggleGroup,
  Pagination,
  Breadcrumb,
  DropdownMenu,
  Dropdown,
  FormField,
  Checkbox,
  type TabsProps,
  type BreadcrumbProps,
  type ControlSize,
} from "../../../../../packages/ui/src";
import {
  buttonVariants,
  iconPositions,
  type CustomizationExamples,
} from "./customizationTypes";

const tabItems = [
  {
    value: "workflows",
    label: "Workflows",
    icon: <LuWorkflow />,
    content: "Manage workflows.",
  },
  {
    value: "elements",
    label: "Elements",
    icon: <LuTarget />,
    content: "Inspect elements.",
  },
  {
    value: "data",
    label: "Data",
    icon: <LuDatabase />,
    content: "Review data.",
  },
  {
    value: "log",
    label: "Run log",
    icon: <LuActivity />,
    content: "Review execution history.",
  },
];
function TabsVariants() {
  const [variant, setVariant] =
    useState<NonNullable<TabsProps["variant"]>>("line");
  const [selectedStyle, setSelectedStyle] =
    useState<NonNullable<TabsProps["selectedStyle"]>>("ghost");
  const [indicator, setIndicator] =
    useState<NonNullable<TabsProps["indicator"]>>("auto");
  const [position, setPosition] =
    useState<NonNullable<TabsProps["iconPosition"]>>("top");
  const [orientation, setOrientation] =
    useState<NonNullable<TabsProps["orientation"]>>("horizontal");
  const [size, setSize] = useState<ControlSize>("sm");
  const [fullWidth, setFullWidth] = useState(true);
  return (
    <div className="example-stack" style={{ width: "100%", minWidth: 0 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 130px), 1fr))",
          gap: 8,
        }}
      >
        <FormField label="Variant" htmlFor="tabs-variant">
          <Dropdown
            id="tabs-variant"
            label="Variant"
            value={variant}
            onValueChange={(v) => setVariant(v as typeof variant)}
            options={["default", "line", "ghost"].map((value) => ({
              value,
              label: value,
            }))}
          />
        </FormField>
        <FormField label="Selection background" htmlFor="tabs-selection">
          <Dropdown
            id="tabs-selection"
            label="Selection background"
            value={selectedStyle}
            onValueChange={(v) => setSelectedStyle(v as typeof selectedStyle)}
            options={["default", "ghost", "none"].map((value) => ({
              value,
              label: value,
            }))}
          />
        </FormField>
        <FormField label="Indicator" htmlFor="tabs-indicator">
          <Dropdown
            id="tabs-indicator"
            label="Indicator"
            value={indicator}
            onValueChange={(v) => setIndicator(v as typeof indicator)}
            options={["auto", "top", "bottom", "start", "end", "none"].map(
              (value) => ({ value, label: value }),
            )}
          />
        </FormField>
        <FormField label="Icon position" htmlFor="tabs-icon-position">
          <Dropdown
            id="tabs-icon-position"
            label="Icon position"
            value={position}
            onValueChange={(v) => setPosition(v as typeof position)}
            options={["start", "end", "top", "bottom"].map((value) => ({
              value,
              label: value,
            }))}
          />
        </FormField>
        <FormField label="Orientation" htmlFor="tabs-orientation">
          <Dropdown
            id="tabs-orientation"
            label="Orientation"
            value={orientation}
            onValueChange={(v) => setOrientation(v as typeof orientation)}
            options={["horizontal", "vertical"].map((value) => ({
              value,
              label: value,
            }))}
          />
        </FormField>
        <FormField label="Size" htmlFor="tabs-size">
          <Dropdown
            id="tabs-size"
            label="Size"
            value={size}
            onValueChange={(v) => setSize(v as ControlSize)}
            options={["sm", "md", "lg"].map((value) => ({
              value,
              label: value,
            }))}
          />
        </FormField>
        <div className="tabs-width-option">
          <Checkbox
            label="Full width"
            checked={fullWidth}
            onCheckedChange={setFullWidth}
          />
        </div>
      </div>
      <Tabs
        label="Workspace"
        items={tabItems}
        variant={variant}
        selectedStyle={selectedStyle}
        indicator={indicator}
        iconPosition={position}
        orientation={orientation}
        size={size}
        fullWidth={fullWidth}
      />
    </div>
  );
}
const tabsCode =
  '<Tabs label="Workspace" variant="line" selectedStyle="ghost" indicator="bottom" iconPosition="top" fullWidth items={[\n  { value: "workflows", label: "Workflows", icon: <LuWorkflow />, content: "Manage workflows." },\n  { value: "elements", label: "Elements", icon: <LuTarget />, content: "Inspect elements." },\n  { value: "data", label: "Data", icon: <LuDatabase />, content: "Review data." },\n  { value: "log", label: "Run log", icon: <LuActivity />, content: "Review execution history." },\n]} />';
const toggleVariants = ["ghost", "outline", "solid"] as const;
const paginationVariants = ["default", "outline", "ghost"] as const;
function MenuVariants() {
  const [action, setAction] = useState("");
  return (
    <div className="example-stack">
      <DropdownMenu
        label="Project actions"
        triggerProps={{ variant: "outline" }}
        items={[
          {
            id: "edit",
            label: "Edit",
            group: "Manage",
            onSelect: () => setAction("Edit"),
          },
          {
            id: "duplicate",
            label: "Duplicate",
            group: "Manage",
            onSelect: () => setAction("Duplicate"),
          },
          {
            id: "delete",
            label: "Delete",
            group: "Danger zone",
            danger: true,
            onSelect: () => setAction("Delete"),
          },
        ]}
      />
      <small role="status">{action}</small>
    </div>
  );
}
function BreadcrumbVariants() {
  const [variant, setVariant] =
    useState<NonNullable<BreadcrumbProps["variant"]>>("default");
  const [underline, setUnderline] =
    useState<NonNullable<BreadcrumbProps["underline"]>>("none");
  const [separatorStyle, setSeparatorStyle] =
    useState<NonNullable<BreadcrumbProps["separatorStyle"]>>("chevron");
  const [size, setSize] = useState<ControlSize>("md");
  const [collapse, setCollapse] = useState("none");
  const [icons, setIcons] = useState(true);
  const options = (values: string[]) =>
    values.map((value) => ({ value, label: value }));
  return (
    <div className="example-stack" style={{ width: "100%", minWidth: 0 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 130px), 1fr))",
          gap: 8,
        }}
      >
        <FormField label="Variant" htmlFor="breadcrumb-variant">
          <Dropdown
            id="breadcrumb-variant"
            label="Variant"
            value={variant}
            onValueChange={(v) => setVariant(v as typeof variant)}
            options={options(["default", "ghost", "outline", "soft"])}
          />
        </FormField>
        <FormField label="Underline" htmlFor="breadcrumb-underline">
          <Dropdown
            id="breadcrumb-underline"
            label="Underline"
            value={underline}
            onValueChange={(v) => setUnderline(v as typeof underline)}
            options={options(["none", "hover", "always"])}
          />
        </FormField>
        <FormField label="Separator" htmlFor="breadcrumb-separator">
          <Dropdown
            id="breadcrumb-separator"
            label="Separator"
            value={separatorStyle}
            onValueChange={(v) => setSeparatorStyle(v as typeof separatorStyle)}
            options={options(["chevron", "slash", "dot", "none"])}
          />
        </FormField>
        <FormField label="Size" htmlFor="breadcrumb-size">
          <Dropdown
            id="breadcrumb-size"
            label="Size"
            value={size}
            onValueChange={(v) => setSize(v as ControlSize)}
            options={options(["sm", "md", "lg"])}
          />
        </FormField>
        <FormField label="Collapse" htmlFor="breadcrumb-collapse">
          <Dropdown
            id="breadcrumb-collapse"
            label="Collapse"
            value={collapse}
            onValueChange={setCollapse}
            options={options(["none", "ellipsis", "dropdown"])}
          />
        </FormField>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            alignSelf: "end",
            minHeight: 36,
          }}
        >
          <Checkbox
            label="Show icons"
            checked={icons}
            onCheckedChange={setIcons}
          />
        </div>
      </div>
      <Breadcrumb
        variant={variant}
        underline={underline}
        separatorStyle={separatorStyle}
        size={size}
        maxItems={collapse === "none" ? undefined : 3}
        collapseMode={collapse === "dropdown" ? "dropdown" : "ellipsis"}
        items={[
          {
            label: "Home",
            href: "#introduction",
            icon: icons ? <LuHouse /> : undefined,
          },
          {
            label: "Projects",
            href: "#button",
            icon: icons ? <LuFolder /> : undefined,
          },
          {
            label: "Atlas",
            href: "#card",
            icon: icons ? <LuDatabase /> : undefined,
          },
          { label: "Settings", icon: icons ? <LuSettings /> : undefined },
        ]}
      />
    </div>
  );
}
export const actionCustomizations: CustomizationExamples = {
  tabs: {
    api: [
      ["variant", "default | line | ghost", "default"],
      ["selectedStyle", "default | ghost | none", "default"],
      ["indicator", "auto | top | bottom | start | end | none", "auto"],
      iconPositions,
      ["orientation", "horizontal | vertical", "horizontal"],
      ["size", "sm | md | lg", "sm"],
      ["fullWidth", "boolean", "false"],
      ["TabItem.icon", "ReactNode (decorative)", "optional"],
    ],
    code: tabsCode,
    Preview: TabsVariants,
    note: "Compose the tab background, selection treatment, indicator, icons and orientation. Arrow keys follow the tab orientation; Home and End jump between enabled tabs.",
  },
  button: {
    api: [
      [
        "variant",
        "primary | secondary | ghost | destructive | outline | link",
        "secondary",
      ],
    ],
    code: buttonVariants
      .map((v) => '<Button variant="' + v + '">' + v + "</Button>")
      .join("\n"),
    Preview: () => (
      <div className="example-row">
        {buttonVariants.map((v) => (
          <Button key={v} variant={v}>
            {v}
          </Button>
        ))}
      </div>
    ),
  },
  "icon-button": {
    api: [
      [
        "variant",
        "primary | secondary | ghost | destructive | outline | link",
        "secondary",
      ],
    ],
    code: buttonVariants
      .map(
        (v) =>
          '<IconButton label="Add" variant="' + v + '"><LuPlus /></IconButton>',
      )
      .join("\n"),
    Preview: () => (
      <div className="example-row">
        {buttonVariants.map((v) => (
          <div
            key={v}
            className="example-stack"
            style={{ gap: 6, justifyItems: "center" }}
          >
            <IconButton label={"Add (" + v + ")"} variant={v}>
              <LuPlus />
            </IconButton>
            <small>{v}</small>
          </div>
        ))}
      </div>
    ),
  },
  "button-group": {
    api: [["layout", "separated | attached", "separated"]],
    code: '<ButtonGroup label="View" layout="attached"><Button>List</Button><Button>Grid</Button></ButtonGroup>\n<ButtonGroup label="Actions" orientation="vertical"><Button>Edit</Button><Button>Save</Button></ButtonGroup>',
    Preview: () => (
      <div className="example-row">
        <ButtonGroup label="View" layout="attached">
          <Button>List</Button>
          <Button>Grid</Button>
        </ButtonGroup>
        <ButtonGroup label="Actions" orientation="vertical">
          <Button>Edit</Button>
          <Button>Save</Button>
        </ButtonGroup>
      </div>
    ),
  },
  toggle: {
    api: [["variant", "ghost | outline | solid", "ghost"], iconPositions],
    code: toggleVariants
      .map(
        (v) =>
          '<Toggle variant="' +
          v +
          '" defaultPressed leadingIcon={<LuBold />}>Bold</Toggle>',
      )
      .join("\n"),
    Preview: () => (
      <div className="example-row">
        {toggleVariants.map((v) => (
          <Toggle key={v} variant={v} defaultPressed leadingIcon={<LuBold />}>
            {v}
          </Toggle>
        ))}
      </div>
    ),
  },
  "toggle-group": {
    api: [["variant", "ghost | outline | solid", "ghost"], iconPositions],
    code: '<ToggleGroup label="Formatting" type="multiple" variant="solid" iconPosition="top" defaultValue={["bold"]} items={[{value:"bold",label:"Bold",icon:<LuBold />},{value:"italic",label:"Italic",icon:<LuItalic />}]} />',
    Preview: () => (
      <div className="example-stack">
        {toggleVariants.map((v) => (
          <ToggleGroup
            key={v}
            label={v}
            type="multiple"
            variant={v}
            iconPosition="top"
            defaultValue={["bold"]}
            items={[
              { value: "bold", label: "Bold", icon: <LuBold /> },
              { value: "italic", label: "Italic", icon: <LuItalic /> },
            ]}
          />
        ))}
      </div>
    ),
  },
  pagination: {
    api: [
      ["variant", "default | outline | ghost", "default"],
      ["size", "sm | md | lg", "sm"],
    ],
    code: paginationVariants
      .map(
        (v) =>
          '<Pagination totalPages={12} defaultPage={3} variant="' + v + '" />',
      )
      .join("\n"),
    Preview: () => (
      <div className="example-stack">
        {paginationVariants.map((v) => (
          <div key={v}>
            <small>{v}</small>
            <Pagination totalPages={12} defaultPage={3} variant={v} />
          </div>
        ))}
      </div>
    ),
  },
  breadcrumb: {
    api: [
      ["variant", "default | ghost | outline | soft", "default"],
      ["underline", "none | hover | always", "none"],
      ["size", "sm | md | lg", "md"],
      ["separatorStyle", "chevron | slash | dot | none", "chevron"],
      ["separator", "ReactNode", "Chevron"],
      ["maxItems", "number", "all (minimum 3 when provided)"],
      ["collapseMode", "ellipsis | dropdown", "ellipsis"],
      ["BreadcrumbItem.icon", "ReactNode (decorative)", "optional"],
      [
        "BreadcrumbItem.renderLink",
        "(props: MenuLinkProps) => ReactNode",
        "optional",
      ],
    ],
    code: '<Breadcrumb variant="soft" underline="none" separatorStyle="slash" size="md" maxItems={3} collapseMode="dropdown" items={[{label:"Home",href:"/"},{label:"Projects",href:"/projects"},{label:"Atlas",href:"/projects/atlas"},{label:"Settings"}]} />',
    Preview: BreadcrumbVariants,
    note: "Combine appearance, underline, size, icons and separator independently. A custom separator overrides the preset. Dropdown collapse keeps hidden ancestor links navigable; renderLink can render a router link when it forwards the supplied anchor props and ref.",
  },
  "dropdown-menu": {
    api: [
      [
        "MenuLinkItem.href",
        "string (navigation item instead of onSelect)",
        "optional",
      ],
      [
        "MenuLinkItem.renderLink",
        "(props: MenuLinkProps) => ReactNode",
        "optional",
      ],
      ["MenuItem.group", "string", "optional"],
      ["MenuItem.separatorBefore", "boolean", "false"],
    ],
    code: '<DropdownMenu label="Project actions" triggerProps={{ variant: "outline" }} items={[{id:"edit",label:"Edit",group:"Manage",onSelect:()=>{}},{id:"delete",label:"Delete",group:"Danger zone",separatorBefore:true,danger:true,onSelect:()=>{}}]} />',
    Preview: MenuVariants,
  },
};
