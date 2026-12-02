"use client";
import { useState } from "react";
import { LuBold, LuItalic, LuUnderline } from "react-icons/lu";
import {
  Button,
  ButtonGroup,
  DropdownMenu,
  Toggle,
  ToggleGroup,
} from "../../../../../packages/ui/src";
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
function TogglePreview() {
  const [pressed, setPressed] = useState(false);
  return (
    <div className="example-row">
      <Toggle
        label="Bold"
        iconOnly
        pressed={pressed}
        onPressedChange={setPressed}
        variant="outline"
      >
        <LuBold aria-hidden="true" />
      </Toggle>
      <Toggle pressed={true} onPressedChange={() => {}} disabled>
        Disabled
      </Toggle>
    </div>
  );
}
function ToggleGroupPreview() {
  const [view, setView] = useState<string | null>("list");
  const [formats, setFormats] = useState<string[]>(["bold"]);
  return (
    <div className="example-stack">
      <ToggleGroup
        label="View"
        type="single"
        value={view}
        onValueChange={setView}
        items={[
          { value: "list", label: "List" },
          { value: "grid", label: "Grid" },
          { value: "table", label: "Table" },
        ]}
        variant="outline"
      />
      <ToggleGroup
        label="Formatting"
        iconOnly
        type="multiple"
        value={formats}
        onValueChange={setFormats}
        items={[
          { value: "bold", label: "Bold", icon: <LuBold aria-hidden="true" /> },
          {
            value: "italic",
            label: "Italic",
            icon: <LuItalic aria-hidden="true" />,
          },
          {
            value: "underline",
            label: "Underline",
            icon: <LuUnderline aria-hidden="true" />,
          },
        ]}
      />
    </div>
  );
}

export const actionExamples: ComponentExample[] = [
  {
    id: "toggle",
    name: "Toggle",
    group: "Actions",
    description: "A pressable button for an independent on/off action.",
    code: '<Toggle label="Bold" iconOnly defaultPressed variant="outline"><LuBold aria-hidden="true" /></Toggle>',
    api: [
      ["pressed / defaultPressed", "boolean", "false"],
      ["onPressedChange", "(pressed: boolean) => void", "optional"],
      ["label / children", "string / ReactNode", "optional"],
      ["iconOnly", "boolean", "false (label required for icon-only)"],
      ["variant", "ghost | outline", "ghost"],
      ["size", "sm | md | lg", "md"],
      ["disabled", "boolean", "false"],
    ],
    Preview: TogglePreview,
  },
  {
    id: "toggle-group",
    name: "Toggle Group",
    group: "Actions",
    description: "Group pressable options with single or multiple selection.",
    code: '<ToggleGroup label="Formatting" iconOnly type="multiple"\n  defaultValue={["bold"]} items={[\n    { value: "bold", label: "Bold", icon: <LuBold aria-hidden="true" /> },\n    { value: "italic", label: "Italic", icon: <LuItalic aria-hidden="true" /> },\n    { value: "underline", label: "Underline", icon: <LuUnderline aria-hidden="true" /> },\n  ]} />',
    api: [
      ["label", "string", "required"],
      ["items", "ToggleGroupItem[]", "required"],
      ["type", "single | multiple", "single"],
      [
        "value / defaultValue",
        "string | null (single), string[] (multiple)",
        "optional",
      ],
      ["onValueChange", "matching value callback", "optional"],
      ["orientation", "horizontal | vertical", "horizontal"],
      ["variant", "ghost | outline", "ghost"],
      ["size", "sm | md | lg", "md"],
      ["iconOnly / disabled", "boolean", "false"],
    ],
    Preview: ToggleGroupPreview,
  },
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
