"use client";
import { useState } from "react";
import {
  LuActivity,
  LuBold,
  LuCheck,
  LuChevronRight,
  LuDatabase,
  LuFolder,
  LuHouse,
  LuItalic,
  LuPlus,
  LuSettings,
  LuTarget,
  LuWorkflow,
} from "react-icons/lu";
import {
  Breadcrumb,
  type BreadcrumbProps,
  Button,
  ButtonGroup,
  type ButtonProps,
  Checkbox,
  type ControlSize,
  Dropdown,
  DropdownMenu,
  FormField,
  IconButton,
  Pagination,
  Stepper,
  type StepperProps,
  Tabs,
  type TabsProps,
  Toggle,
  ToggleGroup,
} from "../../../../../packages/ui/src";
import {
  buttonVariants,
  type CustomizationExamples,
  iconPositions,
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
const workflowItems = [
  {
    value: "account",
    label: "Account setup",
    description: "Create your account",
    icon: <LuHouse />,
  },
  {
    value: "details",
    label: "Personal details",
    description: "Complete your profile",
    icon: <LuSettings />,
  },
  {
    value: "review",
    label: "Review",
    description: "Confirm your information",
    icon: <LuCheck />,
  },
  {
    value: "submit",
    label: "Submit",
    description: "Available after review",
    disabled: true,
  },
];

function StepperVariants() {
  const [variant, setVariant] =
    useState<NonNullable<StepperProps["variant"]>>("card");
  const [orientation, setOrientation] =
    useState<NonNullable<StepperProps["orientation"]>>("vertical");
  const [size, setSize] = useState<ControlSize>("sm");
  const [connectors, setConnectors] = useState(false);
  const [clickable, setClickable] = useState(true);
  const [icons, setIcons] = useState(true);
  const [customIndicator, setCustomIndicator] = useState(false);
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
        <FormField label="Variant" htmlFor="stepper-variant">
          <Dropdown
            id="stepper-variant"
            label="Variant"
            value={variant}
            onValueChange={(v) => setVariant(v as typeof variant)}
            options={options(["default", "card", "ghost", "connected"])}
          />
        </FormField>
        <FormField label="Orientation" htmlFor="stepper-orientation">
          <Dropdown
            id="stepper-orientation"
            label="Orientation"
            value={orientation}
            onValueChange={(v) => setOrientation(v as typeof orientation)}
            options={options(["horizontal", "vertical"])}
          />
        </FormField>
        <FormField label="Size" htmlFor="stepper-size">
          <Dropdown
            id="stepper-size"
            label="Size"
            value={size}
            onValueChange={(v) => setSize(v as ControlSize)}
            options={options(["sm", "md", "lg"])}
          />
        </FormField>
      </div>
      <div className="example-row">
        <Checkbox
          label="Connectors"
          checked={connectors}
          onCheckedChange={setConnectors}
        />
        <Checkbox
          label="Clickable"
          checked={clickable}
          onCheckedChange={setClickable}
        />
        <Checkbox
          label="Leading icons"
          checked={icons}
          onCheckedChange={setIcons}
        />
        <Checkbox
          label="Custom indicators"
          checked={customIndicator}
          onCheckedChange={setCustomIndicator}
        />
      </div>
      <Stepper
        label="Workflow preview"
        variant={variant}
        orientation={orientation}
        size={size}
        defaultValue="details"
        clickable={clickable}
        showConnectors={connectors}
        completedIcon={<LuCheck />}
        renderIndicator={
          customIndicator
            ? ({ number, state }) =>
                state === "completed" ? (
                  <LuCheck />
                ) : (
                  <span>{String(number).padStart(2, "0")}</span>
                )
            : undefined
        }
        items={workflowItems.map((item) => ({
          ...item,
          icon: icons ? item.icon : undefined,
        }))}
      />
      <Stepper
        label="Informational progress"
        variant="connected"
        size="sm"
        defaultValue="details"
        items={[
          { value: "account", label: "Account", completed: false },
          { value: "details", label: "Details" },
          { value: "review", label: "Review", completed: true },
        ]}
      />
    </div>
  );
}

function ButtonVariants() {
  const [variant, setVariant] =
    useState<NonNullable<ButtonProps["variant"]>>("secondary");
  const [align, setAlign] =
    useState<NonNullable<ButtonProps["align"]>>("start");
  const [wrap, setWrap] = useState(true);
  const [descriptive, setDescriptive] = useState(true);
  const [size, setSize] = useState<ControlSize>("md");
  const options = (values: readonly string[]) =>
    values.map((value) => ({ value, label: value }));
  return (
    <div className="example-stack" style={{ width: "100%", minWidth: 0 }}>
      <div className="example-row">
        {buttonVariants.map((v) => (
          <Button key={v} variant={v}>
            {v}
          </Button>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 130px), 1fr))",
          gap: 8,
        }}
      >
        <FormField label="Variant" htmlFor="button-variant">
          <Dropdown
            id="button-variant"
            label="Variant"
            value={variant}
            onValueChange={(v) => setVariant(v as typeof variant)}
            options={options(buttonVariants)}
          />
        </FormField>
        <FormField label="Alignment" htmlFor="button-align">
          <Dropdown
            id="button-align"
            label="Alignment"
            value={align}
            onValueChange={(v) => setAlign(v as typeof align)}
            options={options(["start", "center", "end"])}
          />
        </FormField>
        <FormField label="Size" htmlFor="button-size">
          <Dropdown
            id="button-size"
            label="Size"
            value={size}
            onValueChange={(v) => setSize(v as ControlSize)}
            options={options(["sm", "md", "lg"])}
          />
        </FormField>
      </div>
      <div className="example-row">
        <Checkbox
          label="Description"
          checked={descriptive}
          onCheckedChange={setDescriptive}
        />
        <Checkbox label="Wrap text" checked={wrap} onCheckedChange={setWrap} />
      </div>
      <Button
        variant={variant}
        size={size}
        align={align}
        wrap={wrap}
        description={
          descriptive
            ? "Manage application preferences, notifications and security settings."
            : undefined
        }
        leadingIcon={<LuSettings />}
        trailingIcon={<LuChevronRight />}
        style={{ width: "100%", maxWidth: 280 }}
      >
        General settings
      </Button>
      <Button
        variant="outline"
        align="end"
        description="Continue to the next step"
        trailingIcon={<LuChevronRight />}
      >
        Continue
      </Button>
      <Button variant="primary" description="Start with a new workspace">
        Create project
      </Button>
    </div>
  );
}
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
  stepper: {
    api: [
      ["orientation", "horizontal | vertical", "horizontal"],
      ["variant", "default | card | ghost | connected", "default"],
      ["size", "sm | md | lg", "md"],
      ["showConnectors", "boolean", "true for default and connected"],
      ["StepperItem.description", "ReactNode", "optional"],
      ["StepperItem.icon", "ReactNode (decorative)", "optional"],
      [
        "StepperItem.completed",
        "boolean",
        "inferred for earlier enabled steps",
      ],
      ["StepperItem.disabled", "boolean", "false"],
      ["completedIcon", "ReactNode (decorative)", "checkmark"],
      [
        "renderIndicator",
        "(context: StepperIndicatorContext) => ReactNode",
        "optional",
      ],
    ],
    code: [
      '<Stepper variant="card" orientation="vertical" size="sm" defaultValue="details" clickable completedIcon={<LuCheck />} items={[{ value: "account", label: "Account", description: "Create your account", icon: <LuHouse /> }, { value: "details", label: "Details", description: "Complete your profile", icon: <LuSettings /> }, { value: "review", label: "Review", disabled: true }]} />',
      '<Stepper variant="connected" defaultValue="details" items={[{ value: "account", label: "Account", completed: false }, { value: "details", label: "Details" }, { value: "review", label: "Review", completed: true }]} renderIndicator={({ number, state }) => state === "completed" ? <LuCheck /> : String(number).padStart(2, "0")} />',
    ].join("\n"),
    Preview: StepperVariants,
    note: "Step values are stable IDs. Disabled and current steps take precedence over completion; set completed explicitly for nonsequential workflows. Arrow keys, Home and End move focus without selecting. Enter or Space activates enabled steps. Horizontal steps stack in narrow containers. Indicator content is decorative and must not contain interactive controls.",
  },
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
    code: [
      ...buttonVariants.map(
        (v) => '<Button variant="' + v + '">' + v + "</Button>",
      ),
      '<Button align="start" description="Manage application preferences, notifications and security settings." leadingIcon={<LuSettings />} trailingIcon={<LuChevronRight />} style={{ width: "100%", maxWidth: 280 }}>General settings</Button>',
      '<Button variant="outline" align="end" wrap={false} description="Continue to the next step" trailingIcon={<LuChevronRight />}>Continue</Button>',
      '<Button variant="primary" description="Start with a new workspace">Create project</Button>',
    ].join("\n"),
    Preview: ButtonVariants,
    note: "Descriptions wrap and expand the button by default. Set wrap={false} for ellipsis, or wrap for a multiline label without a description. Alignment is independent of the variant. Existing single-line controls retain their geometry.",
  },
  "icon-button": {
    api: [
      ["shape", "default | circle", "default"],
      [
        "variant",
        "primary | secondary | ghost | destructive | outline | link",
        "secondary",
      ],
    ],
    code:
      buttonVariants
        .map(
          (v) =>
            '<IconButton label="Add" variant="' +
            v +
            '"><LuPlus /></IconButton>',
        )
        .join("\n") +
      '\n<IconButton label="Add" shape="circle" variant="ghost"><LuPlus /></IconButton>',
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
        <div
          className="example-stack"
          style={{ gap: 6, justifyItems: "center" }}
        >
          <IconButton label="Circular add" shape="circle" variant="ghost">
            <LuPlus />
          </IconButton>
          <small>circle</small>
        </div>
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
