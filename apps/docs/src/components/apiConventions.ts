/** The element that receives native attributes, className, style and ref. */
export const customizationTargets: Record<string, string> = {
  button: "button",
  "icon-button": "button",
  input: "input (even when icons are present)",
  textarea: "textarea",
  checkbox: "native checkbox input",
  switch: "switch button",
  dropdown: "trigger button",
  select:
    "Dropdown trigger button (native select handles form submission and validation internally)",
  "radio-group": "fieldset",
  slider: "range input",
  "range-slider": "outer group (two labeled native range inputs)",
  calendar: "outer calendar container",
  "date-picker": "outer picker container",
  "date-range-picker": "outer picker container",
  "date-time-picker": "outer picker container",
  "time-picker": "outer time-control group",
  "number-input": "number input",
  dialog: "native dialog",
  drawer: "native dialog",
  "alert-dialog": "native dialog",
  table: "table (wrapperClassName styles the scrolling wrapper)",
  popover: "outer container (triggerProps styles the trigger)",
  "dropdown-menu": "outer container (triggerProps styles the trigger)",
  toast: "live region",
  tooltip: "outer span",
  badge: "span",
  avatar: "span",
  spinner: "span",
  breadcrumb: "nav",
  pagination: "nav",
  "button-group": "group container",
  toggle: "button",
  "toggle-group": "group container",
};

const sizeRow = ["size", "sm | md | lg", "md"];
const iconsRow = ["leadingIcon / trailingIcon", "ReactNode", "optional"];
const nativeChangeRow = ["onChange", "native React change event", "optional"];
const openRows = [
  ["open / defaultOpen", "boolean", "false"],
  ["onOpenChange", "(open: boolean) => void", "optional"],
];
export const additionalApi: Record<string, string[][]> = {
  button: [
    iconsRow,
    ["onClick", "native mouse event", "optional"],
    ["type", "button | submit | reset", "button"],
  ],
  "icon-button": [sizeRow, ["children", "ReactNode (icon)", "required"]],
  input: [
    sizeRow,
    ["htmlSize", "native character-width hint", "optional"],
    ["value / defaultValue", "native input value", "optional"],
    ["onValueChange", "(value: string) => void", "optional"],
    nativeChangeRow,
  ],
  textarea: [
    ["value / defaultValue", "native textarea value", "optional"],
    ["onValueChange", "(value: string) => void", "optional"],
    nativeChangeRow,
  ],
  checkbox: [
    nativeChangeRow,
    ["name / value / required", "native input attributes", "optional"],
  ],
  switch: [["name / value", "form submission name / string", "optional / on"]],
  dropdown: [
    sizeRow,
    ["leadingIcon", "ReactNode", "optional"],
    ["name", "form submission name", "optional"],
    ["disabled", "boolean", "false"],
    ...openRows,
  ],
  select: [
    sizeRow,
    ["leadingIcon", "ReactNode", "optional"],
    nativeChangeRow,
    ...openRows,
  ],
  slider: [nativeChangeRow, ["disabled", "boolean", "false"]],
  "number-input": [
    sizeRow,
    nativeChangeRow,
    ["disabled / readOnly", "boolean", "false"],
    ["name", "form submission name", "optional"],
  ],
  "dropdown-menu": [
    ...openRows,
    ["triggerContent", "ReactNode", "label and chevron"],
    [
      "triggerProps",
      "Button props (excluding children/ref/onClick)",
      "optional",
    ],
    ["iconOnly", "boolean (with icon content)", "false"],
    ["align", "start | end", "start"],
    ["disabled", "boolean", "false"],
  ],
  popover: [["iconOnly", "boolean (with icon content)", "false"]],
  "alert-dialog": [["cancelLabel", "string", "Cancel"]],
  drawer: [
    ["description", "string", "optional"],
    ["closeOnBackdrop", "boolean", "true"],
  ],
  dialog: [["description", "string", "optional"]],
  toast: [["dismissLabel", "string", "Dismiss notification"]],
  alert: [["icon", "ReactNode", "optional"]],
  table: [["wrapperClassName", "string", "optional"]],
};
