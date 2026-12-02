"use client";
import { useState } from "react";
import { Button, ButtonGroup, DropdownMenu } from "@softsurface/ui";
import type { ComponentExample } from "./types";
function GroupPreview() {
  const [view, setView] = useState("List");
  return (
    <div className="example-stack">
      <ButtonGroup label="View">
        <Button
          variant={view === "List" ? "primary" : "secondary"}
          aria-pressed={view === "List"}
          onClick={() => setView("List")}
        >
          List
        </Button>
        <Button
          variant={view === "Grid" ? "primary" : "secondary"}
          aria-pressed={view === "Grid"}
          onClick={() => setView("Grid")}
        >
          Grid
        </Button>
      </ButtonGroup>
      <small>Selected: {view}</small>
      <ButtonGroup label="Vertical group" orientation="vertical">
        <Button onClick={() => setView("List")}>List view</Button>
        <Button onClick={() => setView("Grid")}>Grid view</Button>
      </ButtonGroup>
    </div>
  );
}
function MenuPreview() {
  const [action, setAction] = useState("");
  return (
    <div className="example-stack">
      <DropdownMenu
        label="Actions"
        items={[
          {
            id: "edit",
            label: "Edit project",
            onSelect: () => setAction("Edit project"),
          },
          {
            id: "duplicate",
            label: "Duplicate",
            onSelect: () => setAction("Duplicate"),
          },
          {
            id: "archive",
            label: "Archive",
            disabled: true,
            onSelect: () => {},
          },
          {
            id: "delete",
            label: "Delete project",
            danger: true,
            onSelect: () => setAction("Delete project"),
          },
        ]}
      />
      <small role="status">
        {action ? "Selected: " + action : "Choose an action."}
      </small>
    </div>
  );
}
export const actionExamples: ComponentExample[] = [
  {
    id: "button-group",
    name: "Button Group",
    group: "Actions",
    description:
      "Arrange related controls with consistent horizontal or vertical spacing.",
    code: '<ButtonGroup label="Project actions">\n  <Button>Cancel</Button>\n  <Button variant="primary">Save</Button>\n</ButtonGroup>',
    api: [
      ["label", "string", "required"],
      ["children", "ReactNode", "required"],
      ["orientation", "horizontal | vertical", "horizontal"],
    ],
    Preview: GroupPreview,
  },
  {
    id: "dropdown-menu",
    name: "Dropdown Menu",
    group: "Actions",
    description:
      "Expose a compact list of actions with keyboard navigation and destructive states.",
    code: '<DropdownMenu label="Actions" items={[\n  { id: "edit", label: "Edit", onSelect: editProject },\n  { id: "delete", label: "Delete", danger: true, onSelect: deleteProject },\n]} />',
    api: [
      ["label", "string", "required"],
      ["items", "MenuItem[]", "required"],
    ],
    Preview: MenuPreview,
  },
];
