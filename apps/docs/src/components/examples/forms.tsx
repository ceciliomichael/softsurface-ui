"use client";
import { useState } from "react";
import {
  Checkbox,
  RadioGroup,
  Slider,
  NumberInput,
  FormField,
  Input,
} from "@softsurface/ui";
import type { ComponentExample } from "./types";

function CheckboxPreview() {
  const [checked, setChecked] = useState(true);
  return (
    <div className="example-stack">
      <Checkbox
        label="Enable email notifications"
        checked={checked}
        onChange={setChecked}
      />
      <Checkbox label="Receive weekly reports" defaultChecked />
      <Checkbox label="Unavailable option" disabled />
    </div>
  );
}
function RadioPreview() {
  const [value, setValue] = useState("daily");
  return (
    <RadioGroup
      label="Report frequency"
      value={value}
      onChange={setValue}
      options={[
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
        { value: "monthly", label: "Monthly" },
        { value: "custom", label: "Custom", disabled: true },
      ]}
    />
  );
}
function SliderPreview() {
  const [value, setValue] = useState(60);
  return (
    <div className="example-fields">
      <Slider label="Volume" value={value} onChange={setValue} />
    </div>
  );
}
function NumberPreview() {
  const [value, setValue] = useState<number | null>(30);
  return (
    <div className="example-fields">
      <label className="example-field-label" htmlFor="retention-example">
        Retention days
      </label>
      <NumberInput
        id="retention-example"
        value={value}
        onChange={setValue}
        min={1}
        max={365}
      />
    </div>
  );
}
function FieldPreview() {
  return (
    <div className="example-fields">
      <FormField
        label="Project name"
        htmlFor="project-name-example"
        description="A recognizable name for your workspace."
        required
      >
        <Input
          id="project-name-example"
          aria-describedby="project-name-example-description"
          required
          placeholder="Atlas Commerce"
        />
      </FormField>
      <FormField
        label="Email address"
        htmlFor="email-example"
        error="Enter a valid email address."
      >
        <Input
          id="email-example"
          aria-invalid="true"
          aria-describedby="email-example-error"
          defaultValue="invalid"
        />
      </FormField>
    </div>
  );
}
export const formExamples: ComponentExample[] = [
  {
    id: "checkbox",
    name: "Checkbox",
    group: "Forms",
    description:
      "Select independent options using a native checkbox with a soft custom surface.",
    code: '<Checkbox label="Enable notifications" checked={checked} onChange={setChecked} />',
    api: [
      ["label", "string", "required"],
      ["checked / defaultChecked", "boolean", "native"],
      ["onChange", "(checked: boolean) => void", "optional"],
      ["disabled", "boolean", "false"],
    ],
    Preview: CheckboxPreview,
  },
  {
    id: "radio-group",
    name: "Radio Group",
    group: "Forms",
    description:
      "Choose one option from a labeled set of native radio controls.",
    code: '<RadioGroup label="Frequency" value={value} onChange={setValue}\n  options={[{ value: "daily", label: "Daily" }, { value: "weekly", label: "Weekly" }]} />',
    api: [
      ["label", "string", "required"],
      ["value", "string", "required"],
      ["options", "RadioOption[]", "required"],
      ["onChange", "(value: string) => void", "required"],
      ["name", "string", "generated"],
      ["disabled", "boolean", "false"],
    ],
    Preview: RadioPreview,
  },
  {
    id: "slider",
    name: "Slider",
    group: "Forms",
    description:
      "Select a numeric value within a range using native keyboard and pointer controls.",
    code: '<Slider label="Volume" value={value} onChange={setValue} min={0} max={100} />',
    api: [
      ["label", "string", "required"],
      ["value", "number", "required"],
      ["onChange", "(value: number) => void", "required"],
      ["min / max / step", "number", "0 / 100 / 1"],
    ],
    Preview: SliderPreview,
  },
  {
    id: "number-input",
    name: "Number Input",
    group: "Forms",
    description:
      "Enter numbers directly or adjust them with increment and decrement buttons.",
    code: '<NumberInput aria-label="Retention days" value={value} onChange={setValue} min={1} max={365} />',
    api: [
      ["value", "number | null", "required"],
      ["onChange", "(value: number | null) => void", "required"],
      ["min / max", "number", "optional"],
      ["step", "number", "1"],
    ],
    Preview: NumberPreview,
  },
  {
    id: "form-field",
    name: "Form Field",
    group: "Forms",
    description:
      "Compose a label, control, description and validation message with consistent spacing.",
    code: '<FormField label="Email" htmlFor="email" description="Your work email.">\n  <Input id="email" type="email" aria-describedby="email-description" />\n</FormField>',
    api: [
      ["label", "string", "required"],
      ["htmlFor", "string", "required"],
      ["description / error", "string", "optional"],
      ["required", "boolean", "false"],
      ["children", "ReactNode", "required"],
    ],
    Preview: FieldPreview,
  },
];
