# Button Group

Arrange related controls with consistent horizontal or vertical spacing.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add button-group button
```

## Local imports and exports

```tsx
import { ButtonGroup } from "./components/ui/components/button-group/ButtonGroup";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { ButtonGroup } from "./components/ui/components/button-group/ButtonGroup";
import { Button } from "./components/ui/components/button/Button";

export default function Example() {
  return (
    <>
      <ButtonGroup label="Project actions">
        <Button>Cancel</Button>
        <Button variant="primary">Save</Button>
      </ButtonGroup>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { ButtonGroup } from "./components/ui/components/button-group/ButtonGroup";
import { Button } from "./components/ui/components/button/Button";

export default function Example() {
  return (
    <>
      <ButtonGroup label="View" layout="attached"><Button>List</Button><Button>Grid</Button></ButtonGroup>
      <ButtonGroup label="Actions" orientation="vertical"><Button>Edit</Button><Button>Save</Button></ButtonGroup>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: group container

### ButtonGroup (ButtonGroupProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| children | ReactNode | required |  |
| label | string | required |  |
| orientation | "horizontal" \| "vertical" \| undefined | "horizontal" |  |
| layout | "separated" \| "attached" \| undefined | "separated" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| label | string | required |
| children | ReactNode | required |
| orientation | horizontal \| vertical | horizontal |
| layout | separated \| attached | separated |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
