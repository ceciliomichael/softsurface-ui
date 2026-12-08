"use client";
import { useState } from "react";
import {
  Tabs,
  Breadcrumb,
  Pagination,
  Stepper,
} from "../../../../../packages/ui/src";
import type { ComponentExample } from "./types";
function TabsPreview() {
  const [value, setValue] = useState("overview");
  return (
    <div className="example-tabs">
      <Tabs
        label="Project views"
        value={value}
        onValueChange={setValue}
        items={[
          {
            value: "overview",
            label: "Overview",
            content: "Monitor your application performance.",
          },
          {
            value: "activity",
            label: "Activity",
            content: "Review recent project activity.",
          },
          {
            value: "settings",
            label: "Settings",
            content: "Manage project preferences.",
          },
        ]}
      />
    </div>
  );
}
function BreadcrumbPreview() {
  return (
    <Breadcrumb
      items={[
        { label: "Documentation", href: "#introduction" },
        { label: "Components", href: "#button" },
        { label: "Breadcrumb" },
      ]}
    />
  );
}
function StepperPreview() {
  const [step, setStep] = useState("details");
  return (
    <div className="example-stack" style={{ width: "100%", minWidth: 0 }}>
      <Stepper
        label="Setup workflow"
        value={step}
        onValueChange={setStep}
        clickable
        items={[
          {
            value: "account",
            label: "Account",
            description: "Create an account",
          },
          {
            value: "details",
            label: "Details",
            description: "Complete your profile",
          },
          { value: "review", label: "Review", disabled: true },
        ]}
      />
      <small role="status">Current step: {step}</small>
    </div>
  );
}
function PaginationPreview() {
  const [page, setPage] = useState(3);
  return (
    <div className="example-stack">
      <Pagination page={page} totalPages={12} onPageChange={setPage} />
      <small>Page {page} of 12</small>
    </div>
  );
}
export const navigationExamples: ComponentExample[] = [
  {
    id: "stepper",
    name: "Stepper",
    group: "Navigation",
    description:
      "Show progress through a workflow with numbered steps, completion states, optional descriptions and navigation.",
    code: '<Stepper label="Setup workflow" value={step} onValueChange={setStep} clickable items={[\n  { value: "account", label: "Account", description: "Create an account" },\n  { value: "details", label: "Details", description: "Complete your profile" },\n  { value: "review", label: "Review", disabled: true },\n]} />',
    api: [
      ["items", "StepperItem[]", "required"],
      ["label", "string", "Steps"],
      ["value / defaultValue", "string", "first enabled step"],
      ["onValueChange", "(value: string) => void", "optional"],
      ["clickable", "boolean", "false"],
    ],
    Preview: StepperPreview,
  },
  {
    id: "tabs",
    name: "Tabs",
    group: "Navigation",
    description:
      "Switch between related content panels with raised segmented tabs and keyboard navigation.",
    code: '<Tabs label="Project" defaultValue="overview" items={[\n  { value: "overview", label: "Overview", content: <p>Overview content</p> },\n  { value: "settings", label: "Settings", content: <p>Settings content</p> },\n]} />',
    api: [
      ["label", "string", "required"],
      ["value / defaultValue", "string", "optional"],
      ["items", "TabItem[]", "required"],
      ["onValueChange", "(value: string) => void", "optional"],
    ],
    Preview: TabsPreview,
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    group: "Navigation",
    description:
      "Show the current location in a page hierarchy with customizable links, separators, icons and collapsed navigation.",
    code: '<Breadcrumb items={[{ label: "Projects", href: "/projects" }, { label: "Atlas Commerce" }]} />',
    api: [
      ["items", "BreadcrumbItem[]", "required"],
      ["label", "string", "Breadcrumb"],
    ],
    Preview: BreadcrumbPreview,
  },
  {
    id: "pagination",
    name: "Pagination",
    group: "Navigation",
    description:
      "Navigate large result sets with bounded page controls and compact ellipses.",
    code: "<Pagination defaultPage={1} totalPages={12} />",
    api: [
      ["page / defaultPage", "number", "1"],
      ["totalPages", "number", "required"],
      ["onPageChange", "(page: number) => void", "optional"],
    ],
    Preview: PaginationPreview,
  },
];
