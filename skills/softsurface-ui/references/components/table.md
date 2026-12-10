# Table

Flat rows, clear alignment and subtle separators inside a raised container.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add table
```

## Local imports and exports

```tsx
import { Table } from "./components/ui/components/table/Table";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Table } from "./components/ui/components/table/Table";

export default function Example() {
  return (
    <>
      <Table columns={["Service", "Status"]}>
        <tr><td>Gateway</td><td>Healthy</td></tr>
      </Table>
    </>
  );
}
```

## Variants and customization

```tsx
"use client";

import { Table } from "./components/ui/components/table/Table";

export default function Example() {
  return (
    <>
      <Table variant="default" density="compact" columns={["Service", "Requests"]}><tr><td>Gateway</td><td>840</td></tr><tr><td>Payments</td><td>420</td></tr></Table>
      <Table variant="striped" density="compact" columns={["Service", "Requests"]}><tr><td>Gateway</td><td>840</td></tr><tr><td>Payments</td><td>420</td></tr></Table>
      <Table variant="outline" density="compact" columns={["Service", "Requests"]}><tr><td>Gateway</td><td>840</td></tr><tr><td>Payments</td><td>420</td></tr></Table>
      <Table variant="flat" density="compact" columns={["Service", "Requests"]}><tr><td>Gateway</td><td>840</td></tr><tr><td>Payments</td><td>420</td></tr></Table>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: table (wrapperClassName styles the scrolling wrapper)

### Table (TableProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| columns | ReactNode[] | required |  |
| children | ReactNode | required |  |
| caption | string \| undefined | optional |  |
| wrapperClassName | string \| undefined | optional |  |
| variant | "outline" \| "default" \| "flat" \| "striped" \| undefined | "default" |  |
| density | "default" \| "compact" \| undefined | "default" |  |
| cellAlign | "start" \| "center" \| "end" \| undefined | "start" |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| columns | ReactNode[] | required |
| children | ReactNode (rows) | required |
| caption | string | optional |
| wrapperClassName | string | optional |
| variant | default \| striped \| outline \| flat | default |
| density | default \| compact | default |
| cellAlign | start \| center \| end | start |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
