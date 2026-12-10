# Empty State

Explain the absence of content and provide an optional next action.

Reference for source CLI version 0.2.12. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add empty-state button
```

## Local imports and exports

```tsx
import { EmptyState } from "./components/ui/components/empty-state/EmptyState";
```

Adjust paths to your configured directory. Load globals.css once.

Examples optionally use react-icons; install it or substitute your own SVGs.

## Usage

```tsx
"use client";

import { useState } from "react";
import { EmptyState } from "./components/ui/components/empty-state/EmptyState";
import { Button } from "./components/ui/components/button/Button";

export default function Example() {
  const [created, setCreated] = useState(false);
  return (
    <>
      <EmptyState title="No projects" description="Create your first project."
        action={<Button onClick={() => setCreated(true)}>Create project</Button>} />
      {created && <p role="status">Project created.</p>}
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { EmptyState } from "./components/ui/components/empty-state/EmptyState";
import { LuFolderOpen } from "react-icons/lu";

export default function Example() {
  return (
    <>
      <EmptyState size="compact" title="No projects" description="Create your first project." icon={<LuFolderOpen />} />
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### EmptyState (EmptyStateProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string | required |  |
| description | string \| undefined | optional |  |
| icon | ReactNode | optional |  |
| action | ReactNode | optional |  |
| size | "default" \| "compact" \| undefined | "default" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| title | string | required |
| description | string | optional |
| icon / action | ReactNode | optional |
| size | default \| compact | default |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
