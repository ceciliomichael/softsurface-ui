"use client";
import { useState } from "react";
import {
  Button,
  Diagram,
  Dropdown,
  Textarea,
} from "../../../../../packages/ui/src";
export const diagramPresets = {
  flowchart: `flowchart TD
    A[Start Process] --> B{Is Valid?}
    B -->|Yes| C[Save Data]
    B -->|No| D[Show Error]
    C --> E((End))
    D --> A`,
  complex: `flowchart TB
    %% Comments should be ignored by parser
    Start([Start: System Init]) ==> Auth{Authenticated?}

    Auth -->|Yes| Gateway["API Gateway (v2.4)"]
    Auth -.->|No: Redirect| Login[/Login Screen/]
    Login --> Start

    subgraph Core_Cluster ["Core Services (Subgraph)"]
        direction LR
        Gateway --> ServiceA[["Worker Node #1"]]
        Gateway --> ServiceB[("Primary DB<br/>PostgreSQL")]
        ServiceA <-->|Sync State| ServiceB

        subgraph Nested_Group ["Nested Cache Layer"]
            Redis[(Redis Cluster)]
            ServiceB --- Redis
        end
    end

    ServiceA -- "Async Event (JSON)" --> Queue>Message Broker]
    Queue --> End((End))

    %% Custom Styling & Classes
    classDef highlight fill:#f96,stroke:#333,stroke-width:2px,color:#000;
    classDef database fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;

    class Gateway highlight;
    class ServiceB,Redis database;
    linkStyle 1 stroke:#ff0000,stroke-width:2px,stroke-dasharray: 5 5;`,
  class: `classDiagram
    class Repository~T~ {
        <<interface>>
        +findById(id: string) T
        +save(entity:_T) void
    }

    class BaseEntity {
        #id: UUID
        #createdAt: DateTime
        +getId() UUID
    }

    class User {
        -passwordHash: string
        +email: string
        +roles: Role[]
        +verifyPassword(plain: string) bool
    }

    class Order {
        +totalAmount: Decimal
        +status: OrderStatus
        +calculateTax() Decimal
    }

    BaseEntity <|-- User : inherits
    BaseEntity <|-- Order : inherits
    Repository <|.. User : implements
    User "1" *-- "0..*" Order : places`,
  state: `stateDiagram-v2
    [*] --> Idle
    Idle --> Processing : ReceiveJob

    state Processing {
        [*] --> Parsing
        Parsing --> Validating
        Validating --> [*]
    }

    state fork_state <<fork>>
    Processing --> fork_state
    fork_state --> UpdateMetrics
    fork_state --> SendWebhook

    state join_state <<join>>
    UpdateMetrics --> join_state
    SendWebhook --> join_state

    join_state --> [*]`,
  usecase: `usecase
direction LR

actor Customer
actor Service as "Order Service" <<system>>

systemBoundary "Order Management"
    Login("Sign in")
    Order("Place order")
    Track("Track order")
    Manage("Manage orders")
end

Customer --- Login
Customer --- Order
Customer --- Track
Service --- Login
Service --- Manage
Order ..> Login : <<include>>`,
  sequence: `sequenceDiagram
    actor User
    participant API as API Gateway
    participant DB as Database
    User->>API: Save project
    API->>DB: Insert record
    DB-->>API: Record created
    API-->>User: Success`,
  er: `erDiagram
    CUSTOMER {
        UUID id PK
        string email
    }
    ORDER {
        UUID id PK
        UUID customer_id FK
        decimal total
    }
    CUSTOMER ||--o{ ORDER : places`,
  mindmap: `mindmap
  root((SoftSurface))
    Components
      Buttons
      Fields
    Content
      Markdown
      Diagrams`,
  gantt: `gantt
    title Release plan
    dateFormat YYYY-MM-DD
    section Design
    Specification :done, spec, 2026-12-01, 3d
    section Development
    Build :active, build, after spec, 7d
    Test :test, after build, 3d
    Release :milestone, release, after test, 0d`,
  pie: `pie
    title Project status
    "Complete" : 42
    "Active" : 28
    "Planned" : 30`,
  xy: `xychart-beta
    title Monthly activity
    x-axis [Jan, Feb, Mar, Apr, May]
    y-axis "Requests" 0 --> 100
    bar [30, 52, 45, 76, 88]
    line [25, 45, 60, 75, 90]`,
};
export const diagramPresetLabels: Record<keyof typeof diagramPresets, string> =
  {
    flowchart: "Flowchart",
    complex: "Complex flowchart",
    class: "Class diagram",
    state: "State diagram",
    usecase: "Use case",
    sequence: "Sequence",
    er: "Entity relationship",
    mindmap: "Mindmap",
    gantt: "Gantt",
    pie: "Pie chart",
    xy: "XY chart",
  };
export function DiagramPlayground() {
  const [preset, setPreset] =
    useState<keyof typeof diagramPresets>("flowchart");
  const [source, setSource] = useState(diagramPresets.flowchart);
  return (
    <div className="diagram-playground">
      <div className="markdown-playground-toolbar">
        <Dropdown
          label="Diagram preset"
          value={preset}
          options={Object.keys(diagramPresets).map((key) => ({
            value: key,
            label: diagramPresetLabels[key as keyof typeof diagramPresets],
          }))}
          onValueChange={(value) => {
            const key = value as keyof typeof diagramPresets;
            setPreset(key);
            setSource(diagramPresets[key]);
          }}
        />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSource(diagramPresets[preset])}
        >
          Reset
        </Button>
      </div>
      <div className="diagram-playground-grid">
        <div className="markdown-playground-editor">
          <strong>Diagram source</strong>
          <Textarea
            aria-label="Diagram source"
            rows={22}
            value={source}
            onValueChange={setSource}
          />
        </div>
        <div className="markdown-playground-preview">
          <strong>Preview</strong>
          <Diagram source={source} title={diagramPresetLabels[preset]} />
        </div>
      </div>
    </div>
  );
}
