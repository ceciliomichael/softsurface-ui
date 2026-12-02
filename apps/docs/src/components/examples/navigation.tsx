"use client";
import { useState } from "react";
import {
  Tabs,
  Breadcrumb,
  Pagination,
  SegmentedControl,
} from "@softsurface/ui";
import type { ComponentExample } from "./types";
function TabsPreview() {
  const [value, setValue] = useState("overview");
  return (
    <Tabs
      label="Project views"
      value={value}
      onChange={setValue}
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
function PaginationPreview() {
  const [page, setPage] = useState(3);
  return (
    <div className="example-stack">
      <Pagination page={page} totalPages={12} onChange={setPage} />
      <small>Page {page} of 12</small>
    </div>
  );
}
function SegmentedPreview() {
  const [value, setValue] = useState("week");
  return (
    <SegmentedControl
      label="Time range"
      value={value}
      onChange={setValue}
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  );
}
export const navigationExamples: ComponentExample[] = [
  {
    id: "tabs",
    name: "Tabs",
    group: "Navigation",
    description:
      "Switch between related content panels with accessible keyboard navigation.",
    code: '<Tabs label="Project" value={value} onChange={setValue} items={[\n  { value: "overview", label: "Overview", content: <p>Overview content</p> },\n  { value: "settings", label: "Settings", content: <p>Settings content</p> },\n]} />',
    api: [
      ["label", "string", "required"],
      ["value", "string", "required"],
      ["items", "TabItem[]", "required"],
      ["onChange", "(value: string) => void", "required"],
    ],
    Preview: TabsPreview,
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    group: "Navigation",
    description:
      "Show the current location within a page hierarchy using ordinary links.",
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
    code: "<Pagination page={page} totalPages={12} onChange={setPage} />",
    api: [
      ["page", "number", "required"],
      ["totalPages", "number", "required"],
      ["onChange", "(page: number) => void", "required"],
    ],
    Preview: PaginationPreview,
  },
  {
    id: "segmented-control",
    name: "Segmented Control",
    group: "Navigation",
    description: "Choose one of several compact, visually separated options.",
    code: '<SegmentedControl label="Range" value={value} onChange={setValue}\n  options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }]} />',
    api: [
      ["label", "string", "required"],
      ["value", "string", "required"],
      ["options", "SegmentOption[]", "required"],
      ["onChange", "(value: string) => void", "required"],
    ],
    Preview: SegmentedPreview,
  },
];
