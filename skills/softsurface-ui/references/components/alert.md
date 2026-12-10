# Alert

Communicate status or an important issue within the page.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add alert
```

## Local imports and exports

```tsx
import { Alert } from "./components/ui/components/alert/Alert";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { Alert } from "./components/ui/components/alert/Alert";

export default function Example() {
  return (
    <>
      <Alert tone="success" title="Deployment complete">Your application is running.</Alert>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Alert } from "./components/ui/components/alert/Alert";
import { LuCheck } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <Alert variant="soft" tone="success" title="Deployment complete" icon={<LuCheck />}>Your application is running.</Alert>
      <Alert variant="outline" tone="success" title="Deployment complete" icon={<LuCheck />}>Your application is running.</Alert>
      <Alert variant="solid" tone="success" title="Deployment complete" icon={<LuCheck />}>Your application is running.</Alert>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### Alert (AlertProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string | required |  |
| children | ReactNode | optional |  |
| tone | Tone \| undefined | "neutral" |  |
| icon | ReactNode | optional |  |
| variant | "outline" \| "soft" \| "solid" \| undefined | "soft" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| title | string | required |
| tone | neutral \| success \| warning \| danger | neutral |
| children | ReactNode | optional |
| icon | ReactNode (decorative) | optional |
| variant | soft \| outline \| solid | soft |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
