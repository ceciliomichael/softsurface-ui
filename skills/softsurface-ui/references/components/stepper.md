# Stepper

Show progress through a workflow with numbered steps, completion states, optional descriptions and navigation.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add stepper
```

## Local imports and exports

```tsx
import { Stepper } from "./components/ui/components/stepper/Stepper";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Stepper } from "./components/ui/components/stepper/Stepper";

export default function Example() {
  const [step, setStep] = useState("details");
  return (
    <>
      <Stepper label="Setup workflow" value={step} onValueChange={setStep} clickable items={[
        { value: "account", label: "Account", description: "Create an account" },
        { value: "details", label: "Details", description: "Complete your profile" },
        { value: "review", label: "Review", disabled: true },
      ]} />
    </>
  );
}
```

## Variants and customization

Step values are stable IDs. Disabled and current steps take precedence over completion; set completed explicitly for nonsequential workflows. Arrow keys, Home and End move focus without selecting. Enter or Space activates enabled steps. Horizontal steps stack in narrow containers. Indicator content is decorative and must not contain interactive controls.

```tsx
"use client";

import { Stepper } from "./components/ui/components/stepper/Stepper";
import { LuCheck, LuHouse, LuSettings } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Stepper variant="card" orientation="vertical" size="sm" defaultValue="details" clickable completedIcon={<LuCheck />} items={[{ value: "account", label: "Account", description: "Create your account", icon: <LuHouse /> }, { value: "details", label: "Details", description: "Complete your profile", icon: <LuSettings /> }, { value: "review", label: "Review", disabled: true }]} />
      <Stepper variant="connected" defaultValue="details" items={[{ value: "account", label: "Account", completed: false }, { value: "details", label: "Details" }, { value: "review", label: "Review", completed: true }]} renderIndicator={({ number, state }) => state === "completed" ? <LuCheck /> : String(number).padStart(2, "0")} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer workflow group (div)

### Stepper (StepperProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| items | StepperItem[] | required |  |
| label | string \| undefined | "Steps" |  |
| orientation | "horizontal" \| "vertical" \| undefined | "horizontal" |  |
| variant | "ghost" \| "default" \| "card" \| "connected" \| undefined | "default" |  |
| size | ControlSize \| undefined | "md" |  |
| clickable | boolean \| undefined | false |  |
| showConnectors | boolean \| undefined | variant === "default" \|\| variant === "connected" |  |
| completedIcon | ReactNode | optional |  |
| renderIndicator | ((context: StepperIndicatorContext) => ReactNode) \| undefined | optional |  |
| value | string \| undefined | optional |  |
| defaultValue | string \| undefined | optional |  |
| onValueChange | ((value: string) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| items | StepperItem[] | required |
| label | string | Steps |
| value / defaultValue | string | first enabled step |
| onValueChange | (value: string) => void | optional |
| clickable | boolean | false |
| orientation | horizontal \| vertical | horizontal |
| variant | default \| card \| ghost \| connected | default |
| size | sm \| md \| lg | md |
| showConnectors | boolean | true for default and connected |
| StepperItem.description | ReactNode | optional |
| StepperItem.icon | ReactNode (decorative) | optional |
| StepperItem.completed | boolean | inferred for earlier enabled steps |
| StepperItem.disabled | boolean | false |
| completedIcon | ReactNode (decorative) | checkmark |
| renderIndicator | (context: StepperIndicatorContext) => ReactNode | optional |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
