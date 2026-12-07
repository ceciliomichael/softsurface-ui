"use client";
import { useState } from "react";
import {
  Checkbox,
  Select,
  Questionnaire,
  type QuestionnaireAnswers,
  RadioGroup,
  Slider,
  RangeSlider,
  NumberInput,
  FormField,
  Input,
  ColorPicker,
} from "../../../../../packages/ui/src";
import type { ComponentExample } from "./types";

function ColorPickerPreview() {
  const [color, setColor] = useState("#527DAD");
  return (
    <ColorPicker label="Accent color" value={color} onValueChange={setColor} />
  );
}

function CheckboxPreview() {
  const [checked, setChecked] = useState(true);
  return (
    <div className="example-stack">
      <Checkbox
        label="Enable email notifications"
        checked={checked}
        onCheckedChange={setChecked}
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
      onValueChange={setValue}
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
      <Slider label="Volume" value={value} onValueChange={setValue} />
    </div>
  );
}
function RangeSliderPreview() {
  const [value, setValue] = useState<[number, number]>([20, 80]);
  return (
    <div className="example-fields">
      <RangeSlider
        label="Budget range"
        min={0}
        max={100}
        step={5}
        value={value}
        onValueChange={setValue}
      />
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
        onValueChange={setValue}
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
function SelectPreview() {
  const [value, setValue] = useState("");
  const options = [
    { value: "production", label: "Production" },
    { value: "staging", label: "Staging" },
    { value: "development", label: "Development" },
    { value: "archive", label: "Archived", disabled: true },
  ];
  return (
    <div className="example-fields">
      <FormField label="Environment" htmlFor="select-environment" required>
        <Select
          id="select-environment"
          label="Environment"
          name="environment"
          required
          placeholder="Select environment"
          options={options}
          value={value}
          onValueChange={setValue}
        />
      </FormField>
      <Select
        label="Disabled environment"
        options={options}
        defaultValue="production"
        disabled
      />
    </div>
  );
}
function QuestionnairePreview() {
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({
    frequency: "weekly",
    channels: ["email"],
  });
  return (
    <div className="example-fields">
      <Questionnaire
        questions={[
          {
            id: "frequency",
            label: "How often should reports be generated?",
            type: "single",
            options: [
              { value: "daily", label: "Daily" },
              { value: "weekly", label: "Weekly" },
              { value: "monthly", label: "Monthly" },
            ],
          },
          {
            id: "channels",
            label: "Where should reports be sent?",
            type: "multiple",
            options: [
              { value: "email", label: "Email" },
              { value: "dashboard", label: "Dashboard" },
              { value: "sms", label: "SMS", disabled: true },
            ],
          },
        ]}
        value={answers}
        onValueChange={setAnswers}
      />
    </div>
  );
}

export const formExamples: ComponentExample[] = [
  {
    id: "color-picker",
    name: "Color Picker",
    group: "Forms",
    description:
      "Select a color with the saturation/brightness surface, hue, preset swatches or editable HEX, RGB and HSL fields. Supports optional opacity and native form submission.",
    code: '<ColorPicker label="Accent color" name="accent" value={color} onValueChange={setColor} />',
    Preview: ColorPickerPreview,
    api: [
      ["value / defaultValue", "string", "#527DAD"],
      ["onValueChange", "(hex: string) => void", "optional"],
      ["presentation", "popover | inline", "popover"],
      ["showAlpha", "boolean", "false"],
    ],
  },
  {
    id: "range-slider",
    name: "Range Slider",
    group: "Forms",
    description:
      "Select a bounded numeric interval with two independently focusable native range controls. Drag either thumb or click the track; arrow keys adjust the focused thumb. Thumbs cannot cross. Named fields submit nameMin and nameMax.",
    code: '<RangeSlider label="Budget range" name="budget" min={0} max={100} step={5} defaultValue={[20, 80]} />',
    api: [
      ["label", "string", "required"],
      ["value / defaultValue", "[number, number]", "[min, max]"],
      ["onValueChange", "(value: [number, number]) => void", "optional"],
      ["min / max / step", "number", "0 / 100 / 1"],
      ["disabled", "boolean", "false"],
      ["name / form", "string", "optional"],
      ["lowerLabel / upperLabel", "string", "Minimum / Maximum"],
    ],
    Preview: RangeSliderPreview,
  },
  {
    id: "select",
    name: "Select",
    group: "Forms",
    description:
      "A single-select form field using SoftSurfaceUI's custom Dropdown menu, with native form submission, required validation and keyboard navigation.",
    code: '<Select label="Environment" name="environment" defaultValue="prod" placeholder="Select environment" options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]} />',
    api: [
      ["label", "string", "required"],
      ["options", "SelectOption[]", "required"],
      ["value / defaultValue", "string", "optional"],
      ["onValueChange", "(value: string) => void", "optional"],
      ["placeholder", "string", "optional (reserves empty value)"],
      [
        "name / form / required / disabled",
        "native form attributes",
        "optional",
      ],
    ],
    Preview: SelectPreview,
  },
  {
    id: "questionnaire",
    name: "Questionnaire",
    group: "Forms",
    description:
      "Render controlled single-choice and multiple-choice question sets.",
    code: '<Questionnaire questions={[{ id: "frequency", label: "Report frequency", type: "single", options: [{ value: "daily", label: "Daily" }, { value: "weekly", label: "Weekly" }] }]} defaultValue={{ frequency: "daily" }} />',
    api: [
      ["questions", "Question[]", "required"],
      ["value / defaultValue", "Record<string, string | string[]>", "optional"],
      ["onValueChange", "(answers: QuestionnaireAnswers) => void", "optional"],
      ["disabled", "boolean", "false"],
    ],
    Preview: QuestionnairePreview,
  },
  {
    id: "checkbox",
    name: "Checkbox",
    group: "Forms",
    description:
      "Select independent options using a native checkbox with a soft custom surface.",
    code: '<Checkbox label="Enable notifications" defaultChecked />',
    api: [
      ["label", "string", "required"],
      ["checked / defaultChecked", "boolean", "native"],
      ["onCheckedChange", "(checked: boolean) => void", "optional"],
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
    code: '<RadioGroup label="Frequency" defaultValue="daily"\n  options={[{ value: "daily", label: "Daily" }, { value: "weekly", label: "Weekly" }]} />',
    api: [
      ["label", "string", "required"],
      ["value / defaultValue", "string", "optional"],
      ["options", "RadioOption[]", "required"],
      ["onValueChange", "(value: string) => void", "optional"],
      ["name", "string", "generated"],
      ["description", "string", "optional"],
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
    code: '<Slider label="Volume" defaultValue={60} min={0} max={100} />',
    api: [
      ["label", "string", "required"],
      ["value / defaultValue", "number", "optional"],
      ["onValueChange", "(value: number) => void", "optional"],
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
    code: '<NumberInput aria-label="Retention days" defaultValue={30} min={1} max={365} />',
    api: [
      ["value / defaultValue", "number | null", "optional"],
      ["onValueChange", "(value: number | null) => void", "optional"],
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
