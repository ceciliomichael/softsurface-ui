"use client";
import { Diagram, Dropdown } from "../../../../../packages/ui/src";
import { PlaygroundWorkspace } from "../workspace/PlaygroundWorkspace";
import { usePlaygroundDraft } from "../workspace/usePlaygroundDraft";
export const diagramPresets = {
  flowchart: `flowchart TD
    A[Start Process] --> B{Is Valid?}
    B -->|Yes| C[Save Data]
    B -->|No| D[Show Error]
    C --> E((End))
    D --> A
    style node B fill:#f8e8c8,stroke:#ac8650
    style node C fill:#dceee3,stroke:#638f74
    style node D fill:#f5dddd,stroke:#bb7777`,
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
    User "1" *-- "0..*" Order : places
    styleDefault node class header-fill:#dce8f8
    style node Repository header-fill:#e4dff3,stroke:#9685b5
    style node User header-fill:#dceee3,stroke:#86ad96
    style edge 3 stroke:#527dad`,
  state: `stateDiagram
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

    join_state --> [*]
    style node Idle fill:#dce8f8,stroke:#7891b2
    style group Processing fill:#edf2fa,header-fill:#dce8f8,stroke:#7891b2
    style node Validating fill:#dceee3,stroke:#86ad96`,
  activity: `activityDiagram
    start
    :Receive order;
    if (Payment valid?) then (yes)
        :Reserve inventory;
    else (no)
        :Request payment update;
    endif
    object Order record
    :Record outcome;
    note: Retain the transaction history
    stop
    styleDefault node decision fill:#f7e8cf,stroke:#b9a077
    style node "Reserve inventory" fill:#dceee3,stroke:#86ad96
    style node "Request payment update" fill:#f5dddd,stroke:#bb7777`,
  activityLoops: `activityDiagram
    start
    while (More orders?) is (yes)
        :Process order;
    endwhile (no)
    repeat
        :Send confirmation;
    repeat while (Retry needed?) is (yes) not (no)
    stop`,
  activityParallel: `activityDiagram
    start
    :Receive order;
    fork
        :Verify payment;
    fork again
        :Check inventory;
    end fork
    :Complete order;
    stop`,
  activityLanes: `activityDiagram
    |Customer|
    start
    :Submit order;
    |Order service|
    :Validate order;
    if (Accepted?) then (yes)
        |Fulfillment|
        :Prepare shipment;
    else (no)
        |Customer|
        :Review rejection;
        stop
    endif
    |Order service|
    :Send confirmation;
    |Customer|
    :Receive confirmation;
    stop
    style group "Customer" header-fill:#dce8f8
    style group "Order service" header-fill:#dceee3
    style group "Fulfillment" header-fill:#f7e8cf`,
  deployment: `deploymentDiagram
    direction LR
    device Client as "Client device" {
        artifact Browser as "Browser app"
    }
    device Server as "Application server" {
        environment Runtime as "Node.js runtime" {
            artifact API as "Order API"
            artifact UI as "Web bundle"
        }
    }
    node Database as "Database server" {
        artifact Schema as "Order schema"
    }
    Client --- Server : HTTPS
    Server --- Database : SQL
    styleDefault group device fill:#edf2fa,stroke:#8195b1
    style group Runtime header-fill:#dce8f8
    style group Database fill:#f7e8cf,stroke:#b9a077
    style node API fill:#dceee3,stroke:#86ad96`,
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
Order ..> Login : <<include>>
style group "Order Management" header-fill:#dce8f8
style node Customer stroke:#527dad,color:#527dad
style node Order fill:#dceee3,stroke:#86ad96`,
  sequence: `sequenceDiagram
    actor User
    participant API as API Gateway
    participant DB as Database
    User->>API: Save project
    API->>DB: Insert record
    DB-->>API: Record created
    API-->>User: Success
    style node API fill:#dce8f8,stroke:#7891b2,lifeline:#7891b2
    style node DB fill:#dceee3,stroke:#86ad96,lifeline:#86ad96
    style edge 1 stroke:#527dad,color:#527dad`,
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
    CUSTOMER ||--o{ ORDER : places
    styleDefault node entity key-fill:#dce8f8,key-color:#344863
    style node CUSTOMER header-fill:#dce8f8,stroke:#7891b2
    style node ORDER header-fill:#dceee3,stroke:#86ad96
    style edge 0 stroke:#527dad,label-fill:#dce8f8`,
  dfdContext: `dataFlowDiagram LR
    title Order management context
    level 0
    external Customer "Customer"
    external Warehouse "Warehouse"
    process System "0" "Order management"
    Customer --> System : Order details
    System --> Customer : Order confirmation
    System --> Warehouse : Fulfillment request
    Warehouse --> System : Shipment status`,
  dfd: `dataFlowDiagram LR
    title Order management
    level 1
    external Customer "Customer"
    external Warehouse "Warehouse"
    process Receive "1.0" "Receive order"
    process Fulfill "2.0" "Fulfill order"
    store D1 "Orders"
    Customer --> Receive : Order details
    Receive --> Customer : Order confirmation
    Receive --> Fulfill : Validated order
    Receive --> D1 : Order record
    D1 --> Fulfill : Pending orders
    Fulfill --> Warehouse : Fulfillment request
    Warehouse --> Fulfill : Shipment status
    Fulfill --> D1 : Updated order
    styleDefault node dfd-process fill:#dce8f8,stroke:#8195b1
    style node D1 fill:#dceee3,stroke:#86ad96`,
  dfdLevel1: `dataFlowDiagram LR
    title Receive order decomposition
    level 2
    external Customer "Customer"
    process Validate "1.1" "Validate order"
    process Record "1.2" "Record order"
    store D1 "Orders"
    Customer --> Validate : Order details
    Validate --> Record : Validated order
    Record --> Validate : Recorded order
    Validate --> Customer : Order confirmation
    Record --> D1 : Order record`,
  mindmap: `mindmap
  root((SoftSurface))
    Components
      Buttons
      Fields
    Content
      Markdown
      Diagrams
  style node root fill:#dce8f8,stroke:#7891b2
  style node "Components" fill:#dceee3,stroke:#86ad96
  style node "Content" fill:#f7e8cf,stroke:#b9a077`,
};
export const diagramPresetLabels: Record<keyof typeof diagramPresets, string> =
  {
    flowchart: "Flowchart",
    complex: "Complex flowchart",
    class: "Class diagram",
    state: "State diagram",
    activity: "Activity diagram",
    activityLoops: "Activity loops",
    activityParallel: "Parallel activities",
    activityLanes: "Activity swimlanes",
    deployment: "Deployment diagram",
    usecase: "Use case",
    sequence: "Sequence",
    er: "Entity relationship",
    dfdContext: "Data flow (Level 0)",
    dfd: "Data flow (Level 1)",
    dfdLevel1: "Data flow (Level 2)",
    mindmap: "Mindmap",
  };
export function useDiagramWorkspace() {
  const draft = usePlaygroundDraft(
    "diagram",
    diagramPresets,
    "flowchart" as keyof typeof diagramPresets,
  );
  return {
    kind: "diagram" as const,
    source: draft.source,
    onSourceChange: draft.setSource,
    dirty: draft.dirty,
    onReset: draft.reset,
    toolbar: (
      <Dropdown
        label="Diagram preset"
        value={draft.preset}
        options={Object.keys(diagramPresets).map((key) => ({
          value: key,
          label: diagramPresetLabels[key as keyof typeof diagramPresets],
        }))}
        onValueChange={(value) =>
          draft.setPreset(value as keyof typeof diagramPresets)
        }
      />
    ),
    children: (
      <Diagram
        source={draft.source}
        title={diagramPresetLabels[draft.preset]}
      />
    ),
  };
}
export function DiagramPlayground() {
  const workspace = useDiagramWorkspace();
  return <PlaygroundWorkspace {...workspace} />;
}
