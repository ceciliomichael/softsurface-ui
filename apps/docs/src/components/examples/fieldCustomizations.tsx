"use client";
import { LuSearch } from "react-icons/lu";
import {
  Input,
  Textarea,
  NumberInput,
  Dropdown,
  Select,
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  TimePicker,
  Calendar,
  Card,
  Checkbox,
  RadioGroup,
  Switch,
  FormField,
  Questionnaire,
  ColorPicker,
} from "../../../../../packages/ui/src";
import {
  fieldVariant,
  fieldVariants,
  sizes,
  type CustomizationExamples,
} from "./customizationTypes";
const options = [
  { value: "prod", label: "Production" },
  { value: "dev", label: "Development" },
];
const optionsCode =
  'options={[{ value: "prod", label: "Production" }, { value: "dev", label: "Development" }]}';
const variantsCode = (name: string, attributes: string) =>
  fieldVariants
    .map((v) => "<" + name + ' variant="' + v + '" ' + attributes + " />")
    .join("\n");
const choiceVariant = ["variant", "default | card", "default"];
const navigation = ["navigation", "buttons | dropdown", "buttons"];
const calendarMonths = ["numberOfMonths", "number (1-3)", "1"];
export const fieldCustomizations: CustomizationExamples = {
  "color-picker": {
    Preview: () => (
      <ColorPicker
        presentation="inline"
        defaultValue="#527DADCC"
        showAlpha
        format="rgb"
        presets={["#527DAD", "#4F947B", "#B48746"]}
      />
    ),
    code: '<ColorPicker presentation="inline" defaultValue="#527DADCC" showAlpha format="rgb" presets={["#527DAD","#4F947B","#B48746"]} />',
    api: [
      fieldVariant,
      ["presentation", "popover | inline", "popover"],
      ["format", "hex | rgb | hsl", "hex"],
      ["showAlpha", "boolean", "false"],
      ["presets", "readonly string[]", "theme-independent defaults"],
    ],
    note: "Output values are normalized hexadecimal strings; display format does not change the value contract.",
  },
  input: {
    api: [fieldVariant],
    code: variantsCode(
      "Input",
      'aria-label="Search" placeholder="Search projects..." leadingIcon={<LuSearch />}',
    ),
    Preview: () => (
      <div className="example-fields">
        {fieldVariants.map((v) => (
          <FormField key={v} label={v} htmlFor={"input-" + v}>
            <Input
              id={"input-" + v}
              variant={v}
              placeholder="Search projects..."
              leadingIcon={<LuSearch />}
            />
          </FormField>
        ))}
      </div>
    ),
  },
  textarea: {
    api: [
      fieldVariant,
      ["lineNumbers", "boolean (logical lines; no soft wrapping)", "false"],
    ],
    code:
      variantsCode(
        "Textarea",
        'aria-label="Description" placeholder="Describe your project"',
      ) +
      '\n<Textarea aria-label="Source" lineNumbers rows={5} defaultValue={"# Project notes\\n\\n- Initialize\\n- Build\\n- Ship"} />',
    Preview: () => (
      <div className="example-fields">
        {fieldVariants.map((v) => (
          <FormField key={v} label={v} htmlFor={"textarea-" + v}>
            <Textarea
              id={"textarea-" + v}
              variant={v}
              placeholder="Describe your project"
              rows={2}
            />
          </FormField>
        ))}
        <FormField label="Numbered source" htmlFor="textarea-numbered">
          <Textarea
            id="textarea-numbered"
            lineNumbers
            rows={5}
            defaultValue={"# Project notes\n\n- Initialize\n- Build\n- Ship"}
            spellCheck={false}
          />
        </FormField>
      </div>
    ),
  },
  "number-input": {
    api: [fieldVariant],
    code: variantsCode(
      "NumberInput",
      'aria-label="Quantity" min={0} defaultValue={10}',
    ),
    Preview: () => (
      <div className="example-fields">
        {fieldVariants.map((v) => (
          <FormField key={v} label={v} htmlFor={"number-" + v}>
            <NumberInput
              id={"number-" + v}
              variant={v}
              min={0}
              defaultValue={10}
            />
          </FormField>
        ))}
      </div>
    ),
  },
  dropdown: {
    api: [fieldVariant],
    code: variantsCode(
      "Dropdown",
      'label="Environment" defaultValue="prod" ' + optionsCode,
    ),
    Preview: () => (
      <div className="example-fields">
        {fieldVariants.map((v) => (
          <label key={v} className="example-field-label">
            {v}
            <Dropdown
              label={v + " environment"}
              variant={v}
              defaultValue="prod"
              options={options}
            />
          </label>
        ))}
      </div>
    ),
    note: "Built-in protection: Prevent option clicks from triggering unintended label activation. Selecting an option inside a surrounding label closes the list without reopening the trigger.",
  },
  select: {
    api: [fieldVariant],
    code: variantsCode(
      "Select",
      'label="Environment" defaultValue="prod" ' + optionsCode,
    ),
    Preview: () => (
      <div className="example-fields">
        {fieldVariants.map((v) => (
          <FormField key={v} label={v} htmlFor={"select-" + v}>
            <Select
              id={"select-" + v}
              label={v + " environment"}
              variant={v}
              defaultValue="prod"
              options={options}
            />
          </FormField>
        ))}
      </div>
    ),
  },
  "date-picker": {
    api: [fieldVariant, navigation],
    code: variantsCode(
      "DatePicker",
      'label="Due date" navigation="dropdown" defaultValue="2026-12-04"',
    ),
    Preview: () => (
      <div className="example-fields">
        {fieldVariants.map((v) => (
          <div key={v}>
            <small>{v}</small>
            <DatePicker
              label={v + " due date"}
              variant={v}
              navigation="dropdown"
              defaultValue="2026-12-04"
            />
          </div>
        ))}
      </div>
    ),
  },
  "date-range-picker": {
    api: [fieldVariant, navigation, ["numberOfMonths", "1 | 2", "1"]],
    code: variantsCode(
      "DateRangePicker",
      'label="Project dates" numberOfMonths={2} navigation="dropdown"',
    ),
    Preview: () => (
      <div className="example-fields">
        {fieldVariants.map((v) => (
          <div key={v}>
            <small>{v}</small>
            <DateRangePicker
              label={v + " date range"}
              variant={v}
              numberOfMonths={2}
              navigation="dropdown"
            />
          </div>
        ))}
      </div>
    ),
  },
  "date-time-picker": {
    api: [fieldVariant, navigation],
    code: variantsCode(
      "DateTimePicker",
      'label="Schedule" navigation="dropdown" minuteStep={5}',
    ),
    Preview: () => (
      <div className="example-fields">
        {fieldVariants.map((v) => (
          <div key={v}>
            <small>{v}</small>
            <DateTimePicker
              label={v + " schedule"}
              variant={v}
              navigation="dropdown"
              minuteStep={5}
            />
          </div>
        ))}
      </div>
    ),
  },
  "time-picker": {
    api: [fieldVariant],
    code: variantsCode(
      "TimePicker",
      'label="Meeting" defaultValue="09:30" minuteStep={5}',
    ),
    Preview: () => (
      <div className="example-fields">
        {fieldVariants.map((v) => (
          <div key={v}>
            <small>{v}</small>
            <TimePicker
              label={v + " meeting"}
              variant={v}
              defaultValue="09:30"
              minuteStep={5}
            />
          </div>
        ))}
      </div>
    ),
  },
  calendar: {
    api: [calendarMonths, navigation],
    code: '<Card style={{ width: "fit-content", maxWidth: "100%" }}>\n  <Calendar mode="range" numberOfMonths={2} navigation="dropdown" defaultMonth="2026-12-01" />\n</Card>',
    Preview: () => (
      <Card style={{ padding: 12, maxWidth: "100%" }}>
        <Calendar
          mode="range"
          numberOfMonths={2}
          navigation="dropdown"
          defaultMonth="2026-12-01"
        />
      </Card>
    ),
    note: "Multiple months wrap onto separate rows in narrow containers. Calendar remains surface-independent.",
  },
  checkbox: {
    api: [choiceVariant],
    code: '<Checkbox label="Email notifications" variant="card" defaultChecked />\n<Checkbox label="Weekly digest" variant="card" />',
    Preview: () => (
      <div className="example-fields">
        <Checkbox label="Default checkbox" defaultChecked />
        <Checkbox label="Email notifications" variant="card" defaultChecked />
        <Checkbox label="Weekly digest" variant="card" />
        <Checkbox label="Unavailable" variant="card" disabled />
      </div>
    ),
  },
  "radio-group": {
    api: [choiceVariant, ["RadioOption.description", "string", "optional"]],
    code: '<RadioGroup label="Workspace type" variant="card" defaultValue="personal" options={[{value:"personal",label:"Personal",description:"For individuals"},{value:"team",label:"Team",description:"For organizations"}]} />',
    Preview: () => (
      <div className="example-fields">
        <RadioGroup
          label="Workspace type"
          variant="card"
          defaultValue="personal"
          options={[
            {
              value: "personal",
              label: "Personal",
              description: "For individuals",
            },
            { value: "team", label: "Team", description: "For organizations" },
          ]}
        />
      </div>
    ),
  },
  switch: {
    api: [sizes],
    code: '<Switch label="Small" size="sm" defaultChecked />\n<Switch label="Medium" defaultChecked />\n<Switch label="Large" size="lg" defaultChecked />',
    Preview: () => (
      <div className="example-row">
        <Switch label="Small" size="sm" defaultChecked />
        <Switch label="Medium" defaultChecked />
        <Switch label="Large" size="lg" defaultChecked />
      </div>
    ),
  },
  "form-field": {
    api: [["orientation", "horizontal | vertical", "vertical"]],
    code: '<FormField label="Name" htmlFor="horizontal-name" orientation="horizontal" description="Visible to your team."><Input id="horizontal-name" aria-describedby="horizontal-name-description" /></FormField>',
    Preview: () => (
      <div className="example-fields">
        <FormField
          label="Name"
          htmlFor="horizontal-name"
          orientation="horizontal"
          description="Visible to your team."
        >
          <Input
            id="horizontal-name"
            aria-describedby="horizontal-name-description"
          />
        </FormField>
        <FormField label="Vertical" htmlFor="vertical-name">
          <Input id="vertical-name" />
        </FormField>
      </div>
    ),
  },
  questionnaire: {
    api: [["Question.variant", "default | card", "default"]],
    code: '<Questionnaire questions={[{id:"team",label:"Workspace",type:"single",variant:"card",options:[{value:"personal",label:"Personal"},{value:"team",label:"Team"}]}]} />',
    Preview: () => (
      <div className="example-fields">
        <Questionnaire
          questions={[
            {
              id: "team",
              label: "Workspace",
              type: "single",
              variant: "card",
              options: [
                { value: "personal", label: "Personal" },
                { value: "team", label: "Team" },
              ],
            },
            {
              id: "channels",
              label: "Channels",
              type: "multiple",
              variant: "card",
              options: [
                { value: "email", label: "Email" },
                { value: "web", label: "Dashboard" },
              ],
            },
          ]}
        />
      </div>
    ),
  },
};
