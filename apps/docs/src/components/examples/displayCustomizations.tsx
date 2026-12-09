"use client";
import { LuCheck, LuInfo, LuFolderOpen } from "react-icons/lu";
import { useState } from "react";
import {
  Card,
  Badge,
  Alert,
  Toast,
  Progress,
  Table,
  Avatar,
  Accordion,
  Separator,
  Skeleton,
  EmptyState,
  Button,
  Dropdown,
  FormField,
  Input,
  Resizable,
  ResizablePanel,
  ResizableHandle,
} from "../../../../../packages/ui/src";
import { tones, sizes, type CustomizationExamples } from "./customizationTypes";
const cardVariants = ["default", "outline", "flat", "recessed"] as const;
const badgeVariants = ["soft", "solid", "outline", "ghost"] as const;
const tableVariants = ["default", "striped", "outline", "flat"] as const;
const accordionVariants = ["default", "separated", "flush"] as const;
const alertVariants = ["soft", "outline", "solid"] as const;
const toastVariants = ["default", "soft", "outline"] as const;
const cardBackgrounds = [
  "variant",
  "default",
  "secondary",
  "transparent",
  "custom",
];
function CardVariants() {
  const [background, setBackground] = useState("variant");
  const [customColor, setCustomColor] = useState("var(--ss-panel-2)");
  const color =
    background === "variant"
      ? undefined
      : background === "custom"
        ? customColor
        : background;
  return (
    <div className="example-stack" style={{ width: "100%", minWidth: 0 }}>
      <FormField label="Background" htmlFor="card-background">
        <Dropdown
          id="card-background"
          label="Background"
          value={background}
          onValueChange={setBackground}
          options={cardBackgrounds.map((value) => ({
            value,
            label: value === "variant" ? "Variant default" : value,
          }))}
        />
      </FormField>
      {background === "custom" && (
        <FormField label="Custom CSS color" htmlFor="card-custom-color">
          <Input
            id="card-custom-color"
            value={customColor}
            onValueChange={setCustomColor}
            placeholder="#f0f0f0"
          />
        </FormField>
      )}
      <div className="example-cards">
        {cardVariants.map((variant) => (
          <Card key={variant} variant={variant} background={color}>
            <h3>{variant}</h3>
            <p>Workspace settings</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
function ToastVariants() {
  const [open, setOpen] = useState(false);
  const [variant, setVariant] =
    useState<(typeof toastVariants)[number]>("default");
  return (
    <div className="example-row">
      {toastVariants.map((v) => (
        <Button
          key={v}
          onClick={() => {
            setVariant(v);
            setOpen(true);
          }}
        >
          {v}
        </Button>
      ))}
      <Toast
        title="Changes saved"
        description="Your settings have been updated."
        variant={variant}
        tone="success"
        icon={<LuCheck />}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}
export const displayCustomizations: CustomizationExamples = {
  card: {
    api: [
      ["variant", "default | outline | flat | recessed", "default"],
      [
        "background",
        "default | secondary | transparent | CSS color string",
        "variant background",
      ],
    ],
    code:
      cardVariants
        .map(
          (v) =>
            '<Card variant="' +
            v +
            '"><h3>Project details</h3><p>Workspace settings</p></Card>',
        )
        .join("\n") +
      '\n<Card variant="outline" background="secondary">Content</Card>\n<Card variant="outline" background="#f0f0f0">Content</Card>',
    Preview: CardVariants,
    note: "Background is independent of the card variant. Omit it to retain the original appearance; presets follow the theme. Custom CSS colors and variables are supported. Ensure sufficient contrast when supplying custom colors.",
  },
  badge: {
    api: [
      ["variant", "soft | solid | outline | ghost", "soft"],
      ["leadingIcon / trailingIcon", "ReactNode (decorative)", "optional"],
    ],
    code: badgeVariants
      .map(
        (v) =>
          '<Badge variant="' +
          v +
          '" tone="success" leadingIcon={<LuCheck />}>Healthy</Badge>',
      )
      .join("\n"),
    Preview: () => (
      <div className="example-stack">
        {badgeVariants.map((v) => (
          <div className="example-row" key={v}>
            <small style={{ width: 56 }}>{v}</small>
            {(["neutral", "success", "warning", "danger"] as const).map(
              (tone) => (
                <Badge
                  key={tone}
                  variant={v}
                  tone={tone}
                  leadingIcon={tone === "success" ? <LuCheck /> : undefined}
                >
                  {tone}
                </Badge>
              ),
            )}
          </div>
        ))}
      </div>
    ),
  },
  table: {
    api: [
      ["variant", "default | striped | outline | flat", "default"],
      ["density", "default | compact", "default"],
      ["cellAlign", "start | center | end", "start"],
    ],
    code: tableVariants
      .map(
        (v) =>
          '<Table variant="' +
          v +
          '" density="compact" columns={["Service", "Requests"]}><tr><td>Gateway</td><td>840</td></tr><tr><td>Payments</td><td>420</td></tr></Table>',
      )
      .join("\n"),
    Preview: () => (
      <div className="example-stack" style={{ width: "100%" }}>
        {tableVariants.map((v) => (
          <div key={v}>
            <small>{v}</small>
            <Table
              variant={v}
              density="compact"
              columns={["Service", "Requests"]}
            >
              <tr>
                <td>Gateway</td>
                <td>840</td>
              </tr>
              <tr>
                <td>Payments</td>
                <td>420</td>
              </tr>
            </Table>
          </div>
        ))}
      </div>
    ),
  },
  avatar: {
    api: [["shape", "circle | rounded | square", "circle"]],
    code: '<Avatar name="Alex Morgan" shape="circle" />\n<Avatar name="Alex Morgan" shape="rounded" />\n<Avatar name="Alex Morgan" shape="square" />',
    Preview: () => (
      <div className="example-row">
        {(["circle", "rounded", "square"] as const).map((shape) => (
          <Avatar key={shape} name="Alex Morgan" shape={shape} />
        ))}
      </div>
    ),
  },
  accordion: {
    api: [
      ["variant", "default | separated | flush", "default"],
      ["AccordionItem.icon", "ReactNode (decorative)", "optional"],
      ["indicatorPosition", "start | end", "end"],
    ],
    code: accordionVariants
      .map(
        (v) =>
          '<Accordion variant="' +
          v +
          '" indicatorPosition="start" items={[{id:"details",title:"Details",icon:<LuInfo />,content:"Project information."}]} />',
      )
      .join("\n"),
    Preview: () => (
      <div className="example-stack" style={{ width: "100%" }}>
        {accordionVariants.map((v) => (
          <div key={v}>
            <small>{v}</small>
            <Accordion
              variant={v}
              indicatorPosition={v === "flush" ? "start" : "end"}
              items={[
                {
                  id: "details",
                  title: "Details",
                  icon: <LuInfo />,
                  content: "Project information.",
                },
                {
                  id: "settings",
                  title: "Settings",
                  content: "Project preferences.",
                },
              ]}
              defaultValue={["details"]}
            />
          </div>
        ))}
      </div>
    ),
  },
  resizable: {
    api: [
      ["orientation", "horizontal | vertical", "horizontal"],
      ["showGrip", "boolean (handle)", "true"],
      ["--ss-resizebar-size", "CSS length", "8px"],
      ["--ss-resizebar-grip-thickness / length", "CSS length", "2px / 32px"],
    ],
    code: '<Resizable orientation="vertical" style={{height:200}}><ResizablePanel defaultSize={35} minSize={20}>Top</ResizablePanel><ResizableHandle showGrip={false} aria-label="Resize top and bottom" /><ResizablePanel minSize={20}>Bottom</ResizablePanel></Resizable>',
    Preview: () => (
      <Resizable
        orientation="vertical"
        style={{
          height: 200,
          width: "100%",
          border: "1px solid var(--ss-line)",
          borderRadius: "var(--ss-control-radius)",
          overflow: "hidden",
        }}
      >
        <ResizablePanel defaultSize={35} minSize={20} style={{ padding: 12 }}>
          Top
        </ResizablePanel>
        <ResizableHandle showGrip={false} aria-label="Resize top and bottom" />
        <ResizablePanel
          minSize={20}
          style={{ padding: 12, background: "var(--ss-panel-2)" }}
        >
          Bottom
        </ResizablePanel>
      </Resizable>
    ),
  },
  separator: {
    api: [["variant", "solid | dashed", "solid"]],
    code: '<Separator />\n<Separator variant="dashed" />',
    Preview: () => (
      <div className="example-fields">
        <small>Solid</small>
        <Separator />
        <small>Dashed</small>
        <Separator variant="dashed" />
      </div>
    ),
  },
  skeleton: {
    api: [["shape", "rectangle | circle | text", "rectangle"]],
    code: '<Skeleton shape="circle" />\n<Skeleton shape="rectangle" style={{height:60}} />\n<Skeleton shape="text" />',
    Preview: () => (
      <div className="example-fields">
        <Skeleton shape="circle" />
        <Skeleton shape="rectangle" style={{ height: 60 }} />
        <Skeleton shape="text" />
      </div>
    ),
  },
  "empty-state": {
    api: [["size", "default | compact", "default"]],
    code: '<EmptyState size="compact" title="No projects" description="Create your first project." icon={<LuFolderOpen />} />',
    Preview: () => (
      <Card variant="outline">
        <EmptyState
          size="compact"
          title="No projects"
          description="Create your first project."
          icon={<LuFolderOpen />}
        />
      </Card>
    ),
  },
  alert: {
    api: [
      ["variant", "soft | outline | solid", "soft"],
      ["icon", "ReactNode (decorative)", "optional"],
    ],
    code: alertVariants
      .map(
        (v) =>
          '<Alert variant="' +
          v +
          '" tone="success" title="Deployment complete" icon={<LuCheck />}>Your application is running.</Alert>',
      )
      .join("\n"),
    Preview: () => (
      <div className="example-fields">
        {alertVariants.map((v) => (
          <Alert
            key={v}
            variant={v}
            tone="success"
            title={v}
            icon={<LuCheck />}
          >
            Your application is running.
          </Alert>
        ))}
      </div>
    ),
  },
  toast: {
    api: [
      ["variant", "default | soft | outline", "default"],
      tones,
      ["icon", "ReactNode (decorative)", "optional"],
    ],
    code: '<Toast title="Changes saved" description="Your settings have been updated." tone="success" variant="soft" icon={<LuCheck />} open={open} onOpenChange={setOpen} />',
    note: "A title-only toast stays compact. Descriptions and icons are optional; all content remains vertically balanced as the notification grows.",
    Preview: ToastVariants,
  },
  progress: {
    api: [["variant", "default | segmented", "default"], sizes, tones],
    code: '<Progress label="Storage" value={68} tone="success" />\n<Progress label="Upload" value={40} variant="segmented" size="lg" tone="warning" />',
    Preview: () => (
      <div className="example-fields">
        <Progress label="Default" value={68} />
        <Progress
          label="Segmented"
          value={40}
          variant="segmented"
          size="lg"
          tone="warning"
        />
        <Progress label="Compact" value={85} size="sm" tone="success" />
      </div>
    ),
  },
};
