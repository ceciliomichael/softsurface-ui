"use client";
import { useState } from "react";
import {
  Button,
  Dialog,
  Drawer,
  AlertDialog,
  Popover,
  Tooltip,
  Select,
  CommandPalette,
  type DialogProps,
  type DrawerProps,
} from "../../../../../packages/ui/src";
import { dialogSizes, type CustomizationExamples } from "./customizationTypes";
const modalSizes = ["sm", "md", "lg", "xl", "full"] as const;
const sides = ["left", "right", "top", "bottom"] as const;
const sideRow = ["side", "top | bottom | left | right", "top"];
const alignmentRow = ["align", "start | center | end", "center"];
function DialogVariants() {
  const [size, setSize] = useState<DialogProps["size"]>("lg");
  const [open, setOpen] = useState(false);
  return (
    <div className="example-row">
      {modalSizes.map((v) => (
        <Button
          key={v}
          onClick={() => {
            setSize(v);
            setOpen(true);
          }}
        >
          {v}
        </Button>
      ))}
      <Dialog
        title="Project details"
        size={size}
        open={open}
        onOpenChange={setOpen}
        actions={<Button onClick={() => setOpen(false)}>Done</Button>}
      >
        <p>Use the appropriate size for your content.</p>
      </Dialog>
    </div>
  );
}
function DrawerVariants() {
  const [side, setSide] = useState<DrawerProps["side"]>("bottom");
  const [open, setOpen] = useState(false);
  return (
    <div className="example-row">
      {sides.map((v) => (
        <Button
          key={v}
          onClick={() => {
            setSide(v);
            setOpen(true);
          }}
        >
          {v}
        </Button>
      ))}
      <Drawer
        title="Project settings"
        side={side}
        size="lg"
        open={open}
        onOpenChange={setOpen}
        actions={<Button onClick={() => setOpen(false)}>Done</Button>}
      >
        <p>Settings content</p>
      </Drawer>
    </div>
  );
}
function ConfirmVariants() {
  const [tone, setTone] = useState<"neutral" | "danger">("neutral");
  const [open, setOpen] = useState(false);
  return (
    <div className="example-row">
      <Button
        onClick={() => {
          setTone("neutral");
          setOpen(true);
        }}
      >
        Confirm action
      </Button>
      <Button
        variant="destructive"
        onClick={() => {
          setTone("danger");
          setOpen(true);
        }}
      >
        Delete project
      </Button>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        title="Confirm action"
        description="Review your changes before continuing."
        confirmTone={tone}
        onConfirm={() => setOpen(false)}
      />
    </div>
  );
}
function TooltipVariants() {
  const [side, setSide] = useState<(typeof sides)[number]>("bottom");
  const [align, setAlign] = useState<"start" | "center" | "end">("center");
  return (
    <div className="example-stack">
      <div className="example-row">
        <Select
          label="Side"
          value={side}
          onValueChange={(v) => setSide(v as typeof side)}
          options={sides.map((value) => ({ value, label: value }))}
        />
        <Select
          label="Alignment"
          value={align}
          onValueChange={(v) => setAlign(v as typeof align)}
          options={["start", "center", "end"].map((value) => ({
            value,
            label: value,
          }))}
        />
      </div>
      <Tooltip content="Project settings" side={side} align={align}>
        <Button>Hover or focus</Button>
      </Tooltip>
    </div>
  );
}
export const overlayCustomizations: CustomizationExamples = {
  "command-palette": {
    api: [
      ["value / defaultValue", "string", '""'],
      ["onValueChange", "(query: string) => void", "optional"],
    ],
    code: '<CommandPalette open={open} onOpenChange={setOpen} value={query} onValueChange={setQuery} filter="substring" size="sm" closeOnSelect={false} emptyContent="No matching actions." items={[{ id: "theme", label: "Toggle theme", keywords: ["dark", "light"], onSelect: () => setAction("Theme selected") }]} />\n<p role="status">{action}</p>',
    Preview: () => {
      const [open, setOpen] = useState(false);
      const [query, setQuery] = useState("");
      const [action, setAction] = useState("");
      return (
        <div className="example-stack">
          <Button onClick={() => setOpen(true)}>Open compact palette</Button>
          <CommandPalette
            open={open}
            onOpenChange={setOpen}
            value={query}
            onValueChange={setQuery}
            filter="substring"
            size="sm"
            closeOnSelect={false}
            emptyContent="No matching actions."
            items={[
              {
                id: "theme",
                label: "Toggle theme",
                keywords: ["dark", "light"],
                onSelect: () => setAction("Theme selected"),
              },
            ]}
          />
          {action && <p role="status">{action}</p>}
        </div>
      );
    },
    note: "Use external filtering with caller-provided items for remote search. A controlled query remains caller-owned when the palette closes. Command shortcut badges are display-only.",
  },
  dialog: {
    api: [dialogSizes],
    code: '<Dialog size="lg" title="Project details" open={open} onOpenChange={setOpen} actions={<Button onClick={()=>setOpen(false)}>Done</Button>}><p>Project information</p></Dialog>',
    Preview: DialogVariants,
  },
  drawer: {
    api: [dialogSizes, ["side", "left | right | top | bottom", "right"]],
    code: '<Drawer size="lg" side="bottom" title="Settings" open={open} onOpenChange={setOpen} actions={<Button onClick={()=>setOpen(false)}>Done</Button>}><p>Settings content</p></Drawer>',
    Preview: DrawerVariants,
  },
  "alert-dialog": {
    api: [dialogSizes, ["confirmTone", "neutral | danger", "danger"]],
    code: '<AlertDialog title="Confirm action" description="Review your changes." size="sm" confirmTone="neutral" open={open} onOpenChange={setOpen} onConfirm={()=>setOpen(false)} />',
    Preview: ConfirmVariants,
  },
  popover: {
    api: [["panelWidth", "number | string (CSS length)", "260px"]],
    code: '<Popover label="Details" panelWidth={320} triggerProps={{ variant: "outline" }}><p>A wider panel for additional content.</p></Popover>',
    Preview: () => (
      <Popover
        label="Details"
        panelWidth={320}
        triggerProps={{ variant: "outline" }}
      >
        <p>A wider panel for additional content.</p>
      </Popover>
    ),
  },
  tooltip: {
    api: [sideRow, alignmentRow],
    code: '<Tooltip content="Project settings" side="bottom" align="start"><Button>Settings</Button></Tooltip>',
    Preview: TooltipVariants,
  },
};
