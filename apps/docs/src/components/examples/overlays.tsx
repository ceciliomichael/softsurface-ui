"use client";
import { useState } from "react";
import {
  Popover,
  Drawer,
  AlertDialog,
  Button,
  Input,
  FormField,
} from "../../../../../packages/ui/src";
import type { ComponentExample } from "./types";
function PopoverPreview() {
  const [open, setOpen] = useState(false);
  return (
    <Popover
      label="Project details"
      open={open}
      onOpenChange={setOpen}
      side="bottom"
      align="center"
    >
      <div className="example-stack">
        <strong>Project settings</strong>
        <FormField label="Project name" htmlFor="popover-name">
          <Input id="popover-name" defaultValue="Atlas Commerce" />
        </FormField>
        <Button variant="primary" onClick={() => setOpen(false)}>
          Done
        </Button>
      </div>
    </Popover>
  );
}
function DrawerPreview() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer
        title="Project settings"
        open={open}
        onOpenChange={setOpen}
        actions={
          <>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Done
            </Button>
          </>
        }
      >
        <div className="example-stack">
          <FormField label="Project name" htmlFor="drawer-name">
            <Input id="drawer-name" defaultValue="Atlas Commerce" />
          </FormField>
        </div>
      </Drawer>
    </>
  );
}
function ConfirmPreview() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  return (
    <div className="example-stack">
      <Button
        variant={deleted ? "secondary" : "destructive"}
        onClick={() => (deleted ? setDeleted(false) : setOpen(true))}
      >
        {deleted ? "Reset preview" : "Delete project"}
      </Button>
      {deleted && <p role="status">Demo project deleted.</p>}
      <AlertDialog
        title="Delete this project?"
        description="This demonstration removes the sample project from the preview only."
        open={open}
        onOpenChange={setOpen}
        onConfirm={() => {
          setDeleted(true);
          setOpen(false);
        }}
        confirmLabel="Delete project"
      />
    </div>
  );
}
export const overlayExamples: ComponentExample[] = [
  {
    id: "popover",
    name: "Popover",
    group: "Overlays",
    description:
      "Reveal contextual content with configurable placement, controlled visibility, and outside-click or Escape dismissal.",
    code: '<Popover label="Project details" side="bottom" align="center" open={open} onOpenChange={setOpen}>\n  <p>Production environment</p>\n  <Button onClick={() => setOpen(false)}>Done</Button>\n</Popover>',
    api: [
      ["label", "string", "required"],
      ["children", "ReactNode", "required"],
      ["triggerContent", "ReactNode", "label"],
      [
        "triggerProps",
        "Button props (excluding children/ref/onClick)",
        "optional",
      ],
      ["open / defaultOpen", "boolean", "optional / false"],
      ["onOpenChange", "(open: boolean) => void", "optional"],
      ["side", "top | bottom | left | right", "bottom"],
      ["align", "start | center | end", "start"],
      ["disabled", "boolean", "false"],
    ],
    Preview: PopoverPreview,
  },
  {
    id: "drawer",
    name: "Drawer",
    group: "Overlays",
    description:
      "Slide a modal panel in from either side. Dismiss with the backdrop, Escape, or your own actions.",
    code: '<Drawer title="Settings" open={open} onOpenChange={setOpen}\n  actions={<Button onClick={() => setOpen(false)}>Cancel</Button>}>\n  <p>Settings content</p>\n</Drawer>',
    api: [
      ["open / defaultOpen", "boolean", "false"],
      ["onOpenChange", "(open: boolean) => void", "optional"],
      ["title", "string", "required"],
      ["children", "ReactNode", "required"],
      ["side", "left | right", "right"],
      ["actions", "ReactNode", "optional"],
      ["actionsAlign", "start | center | end", "end"],
      ["busy", "boolean", "false"],
    ],
    Preview: DrawerPreview,
  },
  {
    id: "alert-dialog",
    name: "Alert Dialog",
    group: "Overlays",
    description:
      "Require explicit confirmation for an important or destructive action.",
    code: '<AlertDialog title="Delete project?" description="This cannot be undone."\n  open={open} onOpenChange={setOpen}\n  onConfirm={deleteProject} confirmLabel="Delete project" />',
    api: [
      ["open / defaultOpen", "boolean", "false"],
      ["onOpenChange", "(open: boolean) => void", "optional"],
      ["onConfirm", "() => void", "required"],
      ["title / description", "string", "required"],
      ["confirmLabel", "string", "Confirm"],
      ["busy", "boolean", "false"],
    ],
    Preview: ConfirmPreview,
  },
];
