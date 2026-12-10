# Spinner

Indicate ongoing work with an accessible loading status.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add spinner
```

## Local imports and exports

```tsx
import { Spinner } from "./components/ui/components/spinner/Spinner";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Spinner } from "./components/ui/components/spinner/Spinner";

export default function Example() {
  return (
    <>
      <Spinner size="md" label="Loading projects" />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: span

### Spinner (SpinnerProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| label | string \| undefined | "Loading" |  |
| size | ControlSize \| undefined | "md" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| size | sm \| md \| lg | md |
| label | string | Loading |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
