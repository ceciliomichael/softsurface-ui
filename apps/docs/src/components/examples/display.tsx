"use client";
import {
  Avatar,
  Separator,
  Accordion,
  Progress,
  Skeleton,
  EmptyState,
  Card,
  Button,
  Resizable,
  ResizablePanel,
  ResizableHandle,
} from "../../../../../packages/ui/src";
import { LuFolderOpen } from "react-icons/lu";
import { useState } from "react";
import type { ComponentExample } from "./types";
function AvatarPreview() {
  return (
    <div className="example-row">
      <Avatar name="Atlas Commerce" size="sm" />
      <Avatar name="Alex Morgan" />
      <Avatar name="Nexus Gateway" size="lg" />
    </div>
  );
}
function AccordionPreview() {
  return (
    <Accordion
      defaultValue={["first"]}
      items={[
        {
          id: "first",
          title: "What is Soft Surface?",
          content: "A reusable React component library built with CSS Modules.",
        },
        {
          id: "second",
          title: "Can I customize the theme?",
          content:
            "Yes. Override the shared CSS custom properties in your application.",
        },
        {
          id: "third",
          title: "Does it require Next.js?",
          content: "No. It works in regular React applications too.",
        },
      ]}
    />
  );
}
function ProgressPreview() {
  return (
    <div className="example-fields">
      <Progress label="Storage used" value={68} />
      <Progress label="Upload progress" value={24} />
      <Progress label="Complete" value={100} />
    </div>
  );
}
function SkeletonPreview() {
  return (
    <div className="example-fields">
      <Card>
        <div
          className="example-stack"
          aria-busy="true"
          aria-label="Loading project"
        >
          <Skeleton style={{ width: 40, height: 40, borderRadius: 10 }} />
          <Skeleton style={{ width: "60%", height: 20 }} />
          <Skeleton />
          <Skeleton style={{ width: "80%" }} />
        </div>
      </Card>
    </div>
  );
}
function EmptyPreview() {
  const [created, setCreated] = useState(false);
  return created ? (
    <div className="example-stack">
      <Card>
        <h3>Demo project</h3>
        <p>Project created in this preview.</p>
      </Card>
      <Button onClick={() => setCreated(false)}>Reset preview</Button>
    </div>
  ) : (
    <EmptyState
      title="No projects yet"
      description="Create your first project to get started."
      icon={<LuFolderOpen size={20} />}
      action={
        <Button variant="primary" onClick={() => setCreated(true)}>
          Create project
        </Button>
      }
    />
  );
}
function SeparatorPreview() {
  return (
    <div className="example-fields">
      <div>
        <strong>Soft Surface UI</strong>
        <p style={{ color: "var(--ss-muted)", marginTop: 4 }}>
          Reusable components for React applications.
        </p>
      </div>
      <Separator />
      <div className="example-row">
        <span>Documentation</span>
        <Separator orientation="vertical" decorative />
        <span>Components</span>
        <Separator orientation="vertical" decorative />
        <span>Examples</span>
      </div>
    </div>
  );
}

export const displayExamples: ComponentExample[] = [
  {
    id: "resizable",
    name: "Resizable",
    group: "Data display",
    description:
      "Resize adjacent panels using a draggable divider with keyboard controls and sizing constraints.",
    code: '<Resizable style={{width:"100%",height:160}}><ResizablePanel defaultSize={40} minSize={20} style={{padding:12}}>Editor</ResizablePanel><ResizableHandle aria-label="Resize editor and preview" /><ResizablePanel defaultSize={60} minSize={30} style={{padding:12}}>Preview</ResizablePanel></Resizable>',
    api: [
      ["orientation", "horizontal | vertical", "horizontal"],
      ["value / defaultValue", "number[] (percentages)", "panel defaults"],
      ["onValueChange", "(sizes: number[]) => void", "optional"],
      ["keyboardStep", "number (percentage points)", "3"],
      ["ResizablePanel.defaultSize", "number", "equal remaining share"],
      ["ResizablePanel.minSize / maxSize", "number", "0 / 100"],
      ["ResizableHandle.showGrip", "boolean", "true"],
      ["ResizableHandle.disabled", "boolean", "false"],
      ["className / style / ref", "native div attributes", "optional"],
    ],
    Preview: () => (
      <Resizable
        style={{
          width: "100%",
          height: 160,
          border: "1px solid var(--ss-line)",
          borderRadius: "var(--ss-control-radius)",
          overflow: "hidden",
        }}
      >
        <ResizablePanel defaultSize={40} minSize={20} style={{ padding: 12 }}>
          Editor
        </ResizablePanel>
        <ResizableHandle aria-label="Resize editor and preview" />
        <ResizablePanel
          defaultSize={60}
          minSize={30}
          style={{ padding: 12, background: "var(--ss-panel-2)" }}
        >
          Preview
        </ResizablePanel>
      </Resizable>
    ),
  },
  {
    id: "separator",
    name: "Separator",
    group: "Data display",
    description:
      "A subtle standalone horizontal or vertical divider, semantic or decorative.",
    code: '<Separator />\n<Separator orientation="vertical" decorative />',
    api: [
      ["orientation", "horizontal | vertical", "horizontal"],
      ["decorative", "boolean", "false"],
      ["className / style", "native div attributes", "optional"],
    ],
    Preview: SeparatorPreview,
  },
  {
    id: "avatar",
    name: "Avatar",
    group: "Data display",
    description:
      "Display an identity with an optional image and a fallback to initials.",
    code: '<Avatar name="Alex Morgan" size="lg" />',
    api: [
      ["name", "string", "required"],
      ["src", "string", "optional"],
      ["size", "sm | md | lg", "md"],
    ],
    Preview: AvatarPreview,
  },
  {
    id: "accordion",
    name: "Accordion",
    group: "Data display",
    description:
      "Reveal or collapse related content with animated panels and accessible disclosure buttons.",
    code: '<Accordion items={[{ id: "faq", title: "What is Soft Surface?", content: "A reusable UI library." }]} />',
    api: [
      ["items", "AccordionItem[]", "required"],
      ["value / defaultValue", "string[]", "[]"],
      ["onValueChange", "(value: string[]) => void", "optional"],
    ],
    Preview: AccordionPreview,
  },
  {
    id: "progress",
    name: "Progress",
    group: "Data display",
    description:
      "Indicate determinate progress with a native progress element.",
    code: '<Progress label="Upload progress" value={65} />',
    api: [
      ["label", "string", "required"],
      ["value", "number", "required"],
      ["max", "number", "100"],
      ["showValue", "boolean", "true"],
    ],
    Preview: ProgressPreview,
  },
  {
    id: "skeleton",
    name: "Skeleton",
    group: "Data display",
    description:
      "Reserve content space while data loads, with reduced-motion support.",
    code: '<Skeleton style={{ width: "60%", height: 20 }} />',
    api: [
      ["className", "string", "optional"],
      ["style", "CSSProperties", "optional"],
    ],
    Preview: SkeletonPreview,
  },
  {
    id: "empty-state",
    name: "Empty State",
    group: "Data display",
    description:
      "Explain the absence of content and provide an optional next action.",
    code: '<EmptyState title="No projects" description="Create your first project."\n  action={<Button onClick={createProject}>Create project</Button>} />',
    api: [
      ["title", "string", "required"],
      ["description", "string", "optional"],
      ["icon / action", "ReactNode", "optional"],
    ],
    Preview: EmptyPreview,
  },
];
