# Diagram

Native SoftSurface diagram engine with automatic layout, free panning, cursor-centered Ctrl+scroll zoom, fullscreen expansion, independent viewer states, Copy as image and Save image (PNG). Drag, use Space+drag, touch or arrow keys to navigate. No external rendering library.

Reference for source CLI version 0.2.13. This does not confirm npm publication. The installed source and registry remain authoritative.

## Installation

```bash
npx softsurface-ui@latest add diagram
```

## Local imports and exports

```tsx
import { Diagram } from "./components/ui/components/diagram/Diagram";
```

Adjust paths to your configured directory. Load globals.css once.

## Usage

```tsx
"use client";

import { Diagram } from "./components/ui/components/diagram/Diagram";

export default function Example() {
  return (
    <>
      <Diagram source={"flowchart TD\n    A[Start Process] --> B{Is Valid?}\n    B -->|Yes| C[Save Data]\n    B -->|No| D[Show Error]\n    C --> E((End))\n    D --> A\n    style node B fill:#f8e8c8,stroke:#ac8650\n    style node C fill:#dceee3,stroke:#638f74\n    style node D fill:#f5dddd,stroke:#bb7777"} />
    </>
  );
}
```

## Variants and customization

Both input APIs use the same native renderer. DiagramGallery opts into fullscreen navigation across the three examples. Expand to a fitted viewer, drag or use arrow keys to explore, and use Fit and center to recenter. Save image opens a filename dialog; imageFilename optionally overrides the timestamped suggestion. Copy and save export the selected complete diagram at up to 2× native resolution (4096px maximum), independent of the camera. Closing preserves the inline view.

```tsx
"use client";

import { Diagram } from "./components/ui/components/diagram/Diagram";

export default function Example() {
  return (
    <>
      <DiagramGallery>
      <Diagram data={{"direction":"LR","nodes":[{"id":"start","type":"terminal","label":"Start"},{"id":"check","type":"decision","label":"Valid?"},{"id":"save","type":"process","label":"Save"}],"edges":[{"from":"start","to":"check","end":"arrow"},{"from":"check","to":"save","label":"Yes","end":"arrow"}]}} title="Structured data" showSource={false} />
      <Diagram source={"usecase\ndirection LR\n\nactor Customer\nactor Service as \"Order Service\" \u003c\u003csystem>>\n\nsystemBoundary \"Order Management\"\n    Login(\"Sign in\")\n    Order(\"Place order\")\n    Track(\"Track order\")\n    Manage(\"Manage orders\")\nend\n\nCustomer --- Login\nCustomer --- Order\nCustomer --- Track\nService --- Login\nService --- Manage\nOrder ..> Login : \u003c\u003cinclude>>\nstyle group \"Order Management\" header-fill:#dce8f8\nstyle node Customer stroke:#527dad,color:#527dad\nstyle node Order fill:#dceee3,stroke:#86ad96"} title="Use case" />
      <Diagram source={"dataFlowDiagram LR\n    title Order management context\n    level 0\n    external Customer \"Customer\"\n    external Warehouse \"Warehouse\"\n    process System \"0\" \"Order management\"\n    Customer --> System : Order details\n    System --> Customer : Order confirmation\n    System --> Warehouse : Fulfillment request\n    Warehouse --> System : Shipment status"} title="Data flow context" />
      </DiagramGallery>
    </>
  );
}
```

## API reference

Native attributes, ref and customization target: outer Card surface

### Diagram (DiagramProps)

| Property | Type | Default / required | Description |
| --- | --- | --- | --- |
| title | string \| undefined | optional |  |
| showSource | boolean \| undefined | true |  |
| imageFilename | DiagramImageFilename \| undefined | optional | Override the suggested PNG filename; the callback runs when Save image opens. |
| chartOptions | { kind: "xy" \| "pie" \| "gantt" \| ExtendedChartKind; palette?: readonly string[]; taskColors?: DiagramData["taskColors"]; } \| undefined | optional |  |
| source | string \| undefined | conditional |  |
| data | undefined \| DiagramData | conditional |  |

### Usage notes and documented defaults

| Property | Type / options | Default |
| --- | --- | --- |
| source | string | source or data required |
| data | DiagramData | structured model |
| title | string | Diagram |
| showSource | boolean | true |
| imageFilename | string \| ((diagram: DiagramData) => string) | Timestamped PNG |

## Accessibility and verification

Preserve the native semantics and accessible names described in the [component API conventions](../component-api.md). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.
