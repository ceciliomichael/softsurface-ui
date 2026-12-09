"use client";
import { useState } from "react";
import {
  Button,
  IconButton,
  Input,
  Textarea,
  Card,
  Badge,
  Switch,
  Dropdown,
  Dialog,
  Tooltip,
  Table,
} from "../../../../packages/ui/src";
import {
  LuPlus,
  LuSearch,
  LuSettings,
  LuArrowUpRight,
  LuMail,
  LuLock,
} from "react-icons/lu";
import { additionalExamples } from "./examples/index";
const baseExamples = [
  {
    id: "button",
    name: "Button",
    group: "Actions",
    description:
      "Trigger actions with neutral, expressive variants and consistent sizing.",
    code: `<Button variant="primary">Create project</Button>\n<Button>Cancel</Button>\n<Button variant="ghost">Details</Button>\n<Button variant="destructive">Delete</Button>\n<Button align="start" description="Manage application preferences" leadingIcon={<LuSettings />} trailingIcon={<LuArrowUpRight />}>Settings</Button>`,
    api: [
      ["variant", "primary | secondary | ghost | destructive", "secondary"],
      ["size", "sm | md | lg", "md"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    id: "icon-button",
    name: "Icon Button",
    group: "Actions",
    description: "Compact icon actions with a required accessible label.",
    code: `<IconButton label="Add item"><LuPlus /></IconButton>`,
    api: [
      ["label", "string", "required"],
      ["variant", "Button variant", "secondary"],
    ],
  },
  {
    id: "input",
    name: "Input",
    group: "Forms",
    description:
      "Recessed fields with quiet edges, validation and native input behavior.",
    code: `<Input aria-label="Email" type="email" placeholder="you@example.com" />\n<Input aria-label="Search" leadingIcon={<LuSearch />} placeholder="Search components..." />\n<Input aria-label="Password" type="password" trailingIcon={<LuLock />} />`,
    api: [
      ["type", "HTML input type", "text"],
      ["leadingIcon / trailingIcon", "ReactNode (decorative)", "optional"],
      ["aria-invalid", "boolean", "false"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    id: "textarea",
    name: "Textarea",
    group: "Forms",
    description: "Multi-line text entry with the same field styling.",
    code: `<Textarea aria-label="Description" placeholder="Describe your project" />`,
    api: [
      ["rows", "number", "native default"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    id: "dropdown",
    name: "Dropdown",
    group: "Forms",
    description:
      "A controlled selection menu with keyboard navigation and soft floating elevation.",
    code: `<Dropdown label="Environment" defaultValue="prod"\n  options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />`,
    api: [
      ["label", "string", "required"],
      ["value / defaultValue", "string", "optional"],
      ["options", "DropdownOption[]", "required"],
      ["onValueChange", "(value: string) => void", "optional"],
    ],
  },
  {
    id: "switch",
    name: "Switch",
    group: "Forms",
    description:
      "A 44 × 24px pill switch with a smoothly sliding thumb and controlled state.",
    code: `<Switch label="Notifications" defaultChecked />\n<Switch label="Disabled" disabled />`,
    api: [
      ["checked / defaultChecked", "boolean", "optional"],
      ["onCheckedChange", "(checked: boolean) => void", "optional"],
      ["label", "string", "required"],
      ["disabled", "boolean", "false"],
      ["className", "string", "optional (track)"],
    ],
  },
  {
    id: "card",
    name: "Card",
    group: "Data display",
    description:
      "The signature raised surface with layered shadows and fourteen-pixel corners.",
    code: `<Card>\n  <h3>Atlas Commerce</h3>\n  <p>Application monitoring</p>\n</Card>`,
    api: [
      ["children", "ReactNode", "optional"],
      ["className", "string", "optional"],
    ],
  },
  {
    id: "badge",
    name: "Badge",
    group: "Data display",
    description: "Small semantic indicators for status and metadata.",
    code: `<Badge tone="success">Healthy</Badge>\n<Badge tone="warning">Pending</Badge>\n<Badge tone="danger">Failed</Badge>`,
    api: [["tone", "neutral | success | warning | danger", "neutral"]],
  },
  {
    id: "table",
    name: "Table",
    group: "Data display",
    description:
      "Flat rows, clear alignment and subtle separators inside a raised container.",
    code: `<Table columns={["Service", "Status"]}>\n  <tr><td>Gateway</td><td>Healthy</td></tr>\n</Table>`,
    api: [
      ["columns", "ReactNode[]", "required"],
      ["children", "ReactNode (rows)", "required"],
      ["caption", "string", "optional"],
    ],
  },
  {
    id: "dialog",
    name: "Dialog",
    group: "Overlays",
    description:
      "A native modal dialog with a focused surface, accessible title and keyboard dismissal.",
    code: `<Dialog open={open} onOpenChange={setOpen} title="Create project"\n  actions={<><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={save}>Create project</Button></>}\n  actionsAlign="end">\n  <Input aria-label="Name" />\n</Dialog>`,
    api: [
      ["open / defaultOpen", "boolean", "false"],
      ["onOpenChange", "(open: boolean) => void", "optional"],
      ["title", "string", "required"],
      ["busy", "boolean", "false"],
      ["actions", "ReactNode", "optional"],
      ["actionsAlign", "start | center | end", "end"],
      ["closeOnBackdrop", "boolean", "true"],
      ["hideClose", "boolean", "false"],
    ],
  },
  {
    id: "tooltip",
    name: "Tooltip",
    group: "Overlays",
    description:
      "Brief contextual information revealed on hover or keyboard focus and dismissed on trigger activation or Escape.",
    code: `<Tooltip content="Project settings"><LuSettings /></Tooltip>`,
    api: [
      ["content", "ReactNode", "required"],
      ["children", "ReactNode", "required"],
    ],
  },
];
export const examples = [...baseExamples, ...additionalExamples];
export function Example({ id }: { id: string }) {
  const [value, setValue] = useState("prod");
  const [enabled, setEnabled] = useState(true);
  const [open, setOpen] = useState(false);
  switch (id) {
    case "button":
      return (
        <div className="example-stack">
          <div className="example-row">
            <Button variant="primary">Create project</Button>
            <Button>Cancel</Button>
            <Button variant="ghost">Details</Button>
            <Button variant="destructive">Delete</Button>
          </div>
          <div className="example-row">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
          <Button
            align="start"
            description="Manage application preferences"
            leadingIcon={<LuSettings />}
            trailingIcon={<LuArrowUpRight />}
          >
            Settings
          </Button>
        </div>
      );
    case "icon-button":
      return (
        <div className="example-row">
          <IconButton label="Add" variant="primary">
            <LuPlus />
          </IconButton>
          <IconButton label="Search">
            <LuSearch />
          </IconButton>
          <IconButton label="Settings" variant="ghost">
            <LuSettings />
          </IconButton>
        </div>
      );
    case "input":
      return (
        <div className="example-fields">
          <label className="example-field-label">
            Email address
            <Input
              type="email"
              placeholder="you@example.com"
              leadingIcon={<LuMail />}
            />
          </label>
          <label className="example-field-label">
            Search
            <Input
              leadingIcon={<LuSearch />}
              placeholder="Search components..."
            />
          </label>
          <label className="example-field-label">
            Password
            <Input
              type="password"
              trailingIcon={<LuLock />}
              placeholder="Enter password"
            />
          </label>
          <label className="example-field-label">
            Invalid field
            <Input aria-invalid="true" defaultValue="Invalid value" />
          </label>
          <label className="example-field-label">
            Read only
            <Input readOnly value="Readonly value" />
          </label>
          <label className="example-field-label">
            Disabled
            <Input disabled placeholder="Unavailable" />
          </label>
        </div>
      );
    case "textarea":
      return (
        <div className="example-fields">
          <label className="example-field-label">
            Description
            <Textarea placeholder="Describe your project" />
          </label>
        </div>
      );
    case "dropdown":
      return (
        <div className="example-fields">
          <Dropdown
            label="Environment"
            value={value}
            onValueChange={setValue}
            options={[
              { value: "prod", label: "Production" },
              { value: "staging", label: "Staging" },
              { value: "dev", label: "Development" },
              {
                value: "long",
                label:
                  "Production environment with an exceptionally long display name",
              },
              { value: "archived", label: "Archived", disabled: true },
            ]}
          />
          <small>Selected: {value}</small>
        </div>
      );
    case "switch":
      return (
        <div className="example-stack">
          <div className="example-row">
            <Switch
              label={!enabled ? "On" : "Off"}
              checked={!enabled}
              onCheckedChange={(v) => setEnabled(!v)}
            />
            <Switch
              label={enabled ? "On" : "Off"}
              checked={enabled}
              onCheckedChange={setEnabled}
            />
          </div>
          <div className="example-row">
            <Switch label="Disabled off" checked={false} disabled />
            <Switch label="Disabled on" checked={true} disabled />
          </div>
        </div>
      );
    case "card":
      return (
        <div className="example-cards">
          <Card>
            <div className="project-icon">A</div>
            <h3>Atlas Commerce</h3>
            <p>Payment processing services.</p>
            <div className="example-footer">
              <Badge tone="success">Active</Badge>
              <LuArrowUpRight />
            </div>
          </Card>
          <Card>
            <small>Total requests</small>
            <h2 className="metric">24,860</h2>
            <Badge tone="success">+12.4%</Badge>
          </Card>
        </div>
      );
    case "badge":
      return (
        <div className="example-row">
          <Badge>Default</Badge>
          <Badge tone="success">Healthy</Badge>
          <Badge tone="warning">Pending</Badge>
          <Badge tone="danger">Failed</Badge>
        </div>
      );
    case "table":
      return (
        <div className="example-table">
          <Table columns={["Service", "Requests", "Status"]}>
            <tr>
              <td>Gateway</td>
              <td>8,420</td>
              <td>
                <Badge tone="success">Healthy</Badge>
              </td>
            </tr>
            <tr>
              <td>Payments</td>
              <td>2,340</td>
              <td>
                <Badge tone="warning">Degraded</Badge>
              </td>
            </tr>
            <tr>
              <td>Identity</td>
              <td>6,210</td>
              <td>
                <Badge tone="success">Healthy</Badge>
              </td>
            </tr>
          </Table>
        </div>
      );
    case "dialog":
      return (
        <>
          <Button onClick={() => setOpen(true)}>Open dialog</Button>
          <Dialog
            open={open}
            onOpenChange={setOpen}
            title="Create project"
            description="Add a new project to your workspace."
            actions={
              <>
                <Button onClick={() => setOpen(false)}>Cancel</Button>
                <Button variant="primary" onClick={() => setOpen(false)}>
                  Create project
                </Button>
              </>
            }
          >
            <div className="example-stack">
              <label className="example-field-label">
                Project name
                <Input placeholder="My project" />
              </label>
            </div>
          </Dialog>
        </>
      );
    case "tooltip":
      return (
        <Tooltip content="Project settings">
          <LuSettings size={22} />
        </Tooltip>
      );
    default: {
      const Preview = additionalExamples.find(
        (example) => example.id === id,
      )?.Preview;
      return Preview ? <Preview /> : null;
    }
  }
}
