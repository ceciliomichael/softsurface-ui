# Questionnaire

Render controlled single-choice and multiple-choice question sets.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add questionnaire
```

## Local imports and exports

```tsx
import { Questionnaire } from "./components/ui/components/questionnaire/Questionnaire";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Questionnaire } from "./components/ui/components/questionnaire/Questionnaire";

export default function Example() {
  return (
    <>
      <Questionnaire questions={[{ id: "frequency", label: "Report frequency", type: "single", options: [{ value: "daily", label: "Daily" }, { value: "weekly", label: "Weekly" }] }]} defaultValue={{ frequency: "daily" }} />
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Questionnaire } from "./components/ui/components/questionnaire/Questionnaire";

export default function Example() {
  return (
    <>
      <Questionnaire questions={[{id:"team",label:"Workspace",type:"single",variant:"card",options:[{value:"personal",label:"Personal"},{value:"team",label:"Team"}]}]} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### Questionnaire (QuestionnaireProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| questions | Question[] | required |  |
| disabled | boolean \| undefined | optional |  |
| value | QuestionnaireAnswers \| undefined | optional |  |
| defaultValue | QuestionnaireAnswers \| undefined | {} |  |
| onValueChange | ((value: QuestionnaireAnswers) => void) \| undefined | optional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| questions | Question[] | required |
| value / defaultValue | Record<string, string \| string[]> | optional |
| onValueChange | (answers: QuestionnaireAnswers) => void | optional |
| disabled | boolean | false |
| Question.variant | default \| card | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
