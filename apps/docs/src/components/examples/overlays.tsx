"use client";
import { useState } from "react";
import {
  Popover,
  Drawer,
  AlertDialog,
  Button,
  Input,
  FormField,
} from "@softsurface/ui";
import type { ComponentExample } from "./types";
function PopoverPreview() {
  return (
    <Popover label="Project details">
      <div className="example-stack">
        <strong>Atlas Commerce</strong>
        <p>Production environment</p>
        <p>30-day retention</p>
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
        onClose={() => setOpen(false)}
      >
        <div className="example-stack">
          <FormField label="Project name" htmlFor="drawer-name">
            <Input id="drawer-name" defaultValue="Atlas Commerce" />
          </FormField>
          <Button variant="primary" onClick={() => setOpen(false)}>
            Done
          </Button>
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
        onClose={() => setOpen(false)}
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
      "Reveal contextual content beside a trigger, with keyboard and outside-click dismissal.",
    code: '<Popover label="Project details"><p>Production environment</p></Popover>',
    api: [
      ["label", "string", "required"],
      ["children", "ReactNode", "required"],
    ],
    Preview: PopoverPreview,
  },
  {
    id: "drawer",
    name: "Drawer",
    group: "Overlays",
    description: "Open a modal panel along either side of the viewport.",
    code: '<Drawer title="Settings" open={open} onClose={() => setOpen(false)}><p>Settings content</p></Drawer>',
    api: [
      ["open", "boolean", "required"],
      ["onClose", "() => void", "required"],
      ["title", "string", "required"],
      ["children", "ReactNode", "required"],
      ["side", "left | right", "right"],
    ],
    Preview: DrawerPreview,
  },
  {
    id: "alert-dialog",
    name: "Alert Dialog",
    group: "Overlays",
    description:
      "Require explicit confirmation for an important or destructive action.",
    code: '<AlertDialog title="Delete project?" description="This cannot be undone."\n  open={open} onClose={() => setOpen(false)}\n  onConfirm={deleteProject} confirmLabel="Delete project" />',
    api: [
      ["open", "boolean", "required"],
      ["onClose / onConfirm", "() => void", "required"],
      ["title / description", "string", "required"],
      ["confirmLabel", "string", "Confirm"],
      ["busy", "boolean", "false"],
    ],
    Preview: ConfirmPreview,
  },
];
