# Card

The signature raised surface with layered shadows and fourteen-pixel corners.

Reference for source CLI version 0.2.11. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add card
```

## Local imports and exports

```tsx
import { Card } from "./components/ui/components/card/Card";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Card } from "./components/ui/components/card/Card";

export default function Example() {
  return (
    <>
      <Card>
        <h3>Atlas Commerce</h3>
        <p>Application monitoring</p>
      </Card>
    </>
  );
}
```

## Variants and customization

Background is independent of the card variant. Omit it to retain the original appearance; presets follow the theme. Custom CSS colors and variables are supported. Ensure sufficient contrast when supplying custom colors.

```tsx
"use client";

import { Card } from "./components/ui/components/card/Card";

export default function Example() {
  return (
    <>
      <Card variant="default"><h3>Project details</h3><p>Workspace settings</p></Card>
      <Card variant="outline"><h3>Project details</h3><p>Workspace settings</p></Card>
      <Card variant="flat"><h3>Project details</h3><p>Workspace settings</p></Card>
      <Card variant="recessed"><h3>Project details</h3><p>Workspace settings</p></Card>
      <Card variant="outline" background="secondary">Content</Card>
      <Card variant="outline" background="#f0f0f0">Content</Card>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: See the exported declaration and native element.

### Card (CardProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| variant | "outline" \| "default" \| "flat" \| "recessed" \| undefined | "default" |  |
| background | string \| undefined | optional | A theme surface preset or a custom CSS color. Omit to retain the variant background. |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| children | ReactNode | optional |
| className | string | optional |
| variant | default \| outline \| flat \| recessed | default |
| background | default \| secondary \| transparent \| CSS color string | variant background |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
