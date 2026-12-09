import { describe, expect, it } from "vitest";
import { parseDiagram } from "../src/components/diagram/parser/parseDiagram";
import { validateData } from "../src/components/diagram/parser/validation";

describe("native diagram grammar", () => {
  it("parses numbered DFD processes, stores, forward references and shared styles", () => {
    const d = parseDiagram(
      'dataFlowDiagram LR\ntitle Orders\nlevel 1\nCustomer --> P : Order details\nprocess P "1.2" "Record order"\nexternal Customer "Customer"\nstore D1 "Orders"\nP --> D1 : Order record\nD1 --> P : Stored order\nstyleDefault node dfd-process fill:#dce8f8',
    );
    expect(d).toMatchObject({
      kind: "dfd",
      direction: "LR",
      title: "Orders",
      level: 1,
    });
    expect(d.nodes[0]).toMatchObject({
      type: "dfd-process",
      number: "1.2",
      style: { fill: "#dce8f8" },
    });
    expect(d.nodes[2]).toMatchObject({ type: "dfd-store", number: "D1" });
    expect(d.edges).toHaveLength(3);
    expect(d.edges.every((e) => e.end === "arrow" && e.label)).toBe(true);
    expect(validateData(d)).toEqual(d);
  });
  it("rejects invalid DFD connections, identifiers, levels and unsupported shapes", () => {
    const base =
      'dataFlowDiagram\nexternal A "Customer"\nprocess P "1.0" "Order processing"\nstore D1 "Orders"\n';
    for (const suffix of [
      "A --> D1 : Invalid",
      "P --> Missing : Missing",
      "P --> P : Self",
      'A --> P : ""',
      'process Q "1.0" "Duplicate"',
      "level context",
      "level 0",
      "level -1",
    ]) {
      expect(() => parseDiagram(base + suffix)).toThrow();
    }
    expect(() => parseDiagram('dataFlowDiagram\nexternal A "A"')).toThrow(
      /process/,
    );
    expect(() =>
      validateData({
        kind: "dfd",
        nodes: [{ id: "A", type: "actor", label: "A" }],
        edges: [],
      }),
    ).toThrow();
    const context =
      'dataFlowDiagram\nlevel 0\nprocess P "0" "System"\nexternal A "Customer"\nA --> P : Request\nP --> A : Response';
    const parsed = parseDiagram(context);
    expect(parsed).toMatchObject({ kind: "dfd", direction: "LR", level: 0 });
    expect(parseDiagram(context.replace("level 0", "level context"))).toEqual(
      parsed,
    );
    expect(() => parseDiagram(context + '\nprocess Q "1" "Other"')).toThrow(
      /Level 0/,
    );
    expect(() =>
      validateData({
        ...parsed,
        level: 0,
        nodes: [
          ...parsed.nodes,
          { id: "D1", type: "dfd-store", label: "Orders" },
        ],
      }),
    ).toThrow(/Level 0/);
    expect(parseDiagram(base + "level 2").level).toBe(2);
    expect(parseDiagram(base + "level 3").level).toBe(3);
  });
  it("validates extended chart input rather than accepting malformed data", () => {
    for (const source of [
      'areaChart\n{"data":{"labels":["A"],"series":[{"name":"S","values":[1,2]}]}}',
      'donutChart\n{"data":[{"label":"A","value":0}]}',
      'gaugeChart\n{"data":{"value":101}}',
      'bubbleChart\n{"data":{"series":[{"name":"S","points":[{"x":1,"y":2,"size":-1}]}]}}',
      'heatmapChart\n{"data":{"rows":["A"],"columns":["B"],"values":[[1,2]]}}',
      'treemapChart\n{"data":[{"label":"A","value":2,"children":[{"label":"B","value":1}]}]}',
      'histogramChart\n{"data":{"values":[1,2],"bins":0}}',
      'funnelChart\n{"data":[{"label":"A","value":-1}]}',
      'waterfallChart\n{"data":[{"label":"A","value":1,"color":"url(x)"}]}',
    ])
      expect(() => parseDiagram(source)).toThrow();
  });
  it("parses UML activity branches, merges, parallel flows, partitions and terminal paths", () => {
    const data = parseDiagram(`activityDiagram
|Customer|
start
:Submit;
|Service|
if (Valid?) then (yes)
  :Approve;
else (no)
  :Review;
endif
fork
  :Record outcome;
fork again
  |Customer|
  :Notify;
end fork
object Result
note: Audit trail
stop`);
    expect(data.kind).toBe("activity");
    expect(data.groups?.map((g) => g.label)).toEqual(["Customer", "Service"]);
    const find = (type: string) =>
      data.nodes.find((node) => node.type === type)!;
    expect(
      data.edges
        .filter((e) => e.from === find("decision").id)
        .map((e) => e.label),
    ).toEqual(["[yes]", "[no]"]);
    expect(data.edges.filter((e) => e.to === find("merge").id)).toHaveLength(2);
    expect(data.edges.filter((e) => e.from === find("fork").id)).toHaveLength(
      2,
    );
    expect(data.edges.filter((e) => e.to === find("join").id)).toHaveLength(2);
    expect(data.edges.find((e) => e.to === find("note").id)).toMatchObject({
      dashed: true,
    });
    expect(data.edges.some((e) => e.from === find("note").id)).toBe(false);
    const terminal = parseDiagram(
      "activityDiagram\nstart\nif (Valid?) then (yes)\n:Save;\nelse (no)\nstop\nendif\nstop",
    );
    expect(terminal.nodes.filter((n) => n.type === "end")).toHaveLength(2);
    expect(terminal.nodes.some((n) => n.type === "merge")).toBe(false);
    expect(() =>
      parseDiagram("activityDiagram\nstart\nfork\n:A;\nend fork\nstop"),
    ).toThrow(/Line.*two branches/);
    expect(() => parseDiagram("activityDiagram\nstart\n:A;")).toThrow(/stop/);
    expect(() =>
      parseDiagram("activityDiagram\nstart\nif (Valid?) then (yes)\n:A;"),
    ).toThrow(/endif/);
  });
  it("parses pre-test and post-test activity loops with return and exit guards", () => {
    const data = parseDiagram(`activityDiagram
start
while (More?) is (yes)
  :Process;
endwhile (no)
repeat
  :Retry;
repeat while (Again?) is (yes) not (no)
stop`);
    const [before, after] = data.nodes.filter(
      (node) => node.type === "decision",
    );
    expect([before.label, after.label]).toEqual(["More?", "Again?"]);
    const entries = data.nodes.filter((node) => node.type === "merge");
    const process = data.nodes.find((node) => node.label === "Process")!;
    const retry = data.nodes.find((node) => node.label === "Retry")!;
    expect(data.edges).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          from: before.id,
          to: process.id,
          label: "[yes]",
        }),
        expect.objectContaining({ from: process.id, to: entries[0].id }),
        expect.objectContaining({
          from: before.id,
          to: entries[1].id,
          label: "[no]",
        }),
        expect.objectContaining({ from: retry.id, to: after.id }),
        expect.objectContaining({
          from: after.id,
          to: entries[1].id,
          label: "[yes]",
        }),
      ]),
    );
    expect(() =>
      parseDiagram("activityDiagram\nstart\nwhile (More?)\n:Process;\nstop"),
    ).toThrow(/endwhile/);
  });
  it("parses nested deployment nodes, artifacts and labeled communication and dependency links", () => {
    const data = parseDiagram(`deploymentDiagram
direction LR
device Client
device Server as "App server" {
  environment Runtime as "Node.js" {
    artifact API as "service.js"
  }
}
artifact Build
Client --- Server : HTTPS
Build ..> Runtime : <<deploy>>`);
    expect(data.kind).toBe("deployment");
    expect(data.groups).toEqual([
      {
        id: "Client",
        label: "Client",
        kind: "device",
        group: undefined,
        direction: "TB",
      },
      {
        id: "Server",
        label: "App server",
        kind: "device",
        group: undefined,
        direction: "TB",
      },
      {
        id: "Runtime",
        label: "Node.js",
        kind: "environment",
        group: "Server",
        direction: "TB",
      },
    ]);
    expect(data.nodes[0]).toMatchObject({
      id: "API",
      type: "artifact",
      group: "Runtime",
    });
    expect(data.edges[0]).toMatchObject({
      label: "HTTPS",
      dashed: false,
      end: undefined,
    });
    expect(data.edges[1]).toMatchObject({
      label: "<<deploy>>",
      dashed: true,
      end: "open",
    });
    expect(
      parseDiagram(
        "deploymentDiagram\ndevice Client\nnode Server\nClient --- Server",
      ).groups,
    ).toHaveLength(2);
    expect(() =>
      parseDiagram("deploymentDiagram\ndevice Server {\nartifact API"),
    ).toThrow(/Unclosed/);
    expect(() =>
      parseDiagram("deploymentDiagram\ndevice Server\nartifact Server"),
    ).toThrow(/Duplicate/);
    expect(() =>
      parseDiagram("deploymentDiagram\ndevice Server\nServer --- Missing"),
    ).toThrow(/Unknown edge endpoint/);
  });
  it("parses cycles, nested subgraphs, quoted breaks, connectors and safe custom styles", () => {
    const data = parseDiagram(`flowchart TB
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
    linkStyle 1 stroke:#ff0000,stroke-width:2px,stroke-dasharray: 5 5;`);
    expect(data.nodes).toHaveLength(9);
    expect(data.edges).toHaveLength(10);
    expect(data.nodes.find((node) => node.id === "ServiceB")).toMatchObject({
      type: "database",
      label: "Primary DB\nPostgreSQL",
      group: "Core_Cluster",
      style: { fill: "#e1f5fe", stroke: "#0288d1" },
    });
    expect(data.groups).toEqual([
      {
        id: "Core_Cluster",
        label: "Core Services (Subgraph)",
        group: undefined,
        direction: "LR",
      },
      {
        id: "Nested_Group",
        label: "Nested Cache Layer",
        group: "Core_Cluster",
      },
    ]);
    expect(data.edges[1].style).toMatchObject({
      stroke: "#ff0000",
      strokeWidth: 2,
      dash: "5 5",
    });
    expect(
      data.edges.find((edge) => edge.label === "Sync State"),
    ).toMatchObject({ start: "arrow", end: "arrow" });
  });
  it("preserves class stereotypes, generic parameters, fields, methods and UML relationship semantics", () => {
    const data = parseDiagram(`classDiagram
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
    User "1" *-- "0..*" Order : places`);
    expect(data.nodes).toHaveLength(4);
    expect(data.nodes[0]).toMatchObject({
      label: "Repository<T>",
      stereotype: "interface",
      methods: ["+findById(id: string) T", "+save(entity:_T) void"],
    });
    expect(data.edges[2]).toMatchObject({
      start: "triangle",
      dashed: true,
      label: "implements",
    });
    expect(data.edges[3]).toMatchObject({
      start: "filled-diamond",
      startLabel: "1",
      endLabel: "0..*",
    });
  });
  it("distinguishes nested state boundaries and fork/join pseudostates", () => {
    const data = parseDiagram(`stateDiagram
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
    join_state --> [*]`);
    expect(data.groups).toMatchObject([{ id: "Processing" }]);
    expect(data.nodes.filter((node) => node.type === "start")).toHaveLength(2);
    expect(data.nodes.filter((node) => node.type === "end")).toHaveLength(2);
    expect(data.nodes.find((node) => node.id === "Parsing")?.group).toBe(
      "Processing",
    );
    expect(data.nodes.find((node) => node.id === "fork_state")?.type).toBe(
      "fork",
    );
    expect(data.nodes.find((node) => node.id === "join_state")?.type).toBe(
      "join",
    );
    expect(data.edges).toHaveLength(11);
  });
  it("recognizes use cases, actors and system boundaries", () => {
    const data = parseDiagram(`usecase-beta
direction LR
actor Customer
systemBoundary "Order Management"
    Login("Sign in")
    Order("Place order")
end
Customer --> Login
Customer --> Order
Order ..> Login : <<include>>`);
    expect(data.nodes.map((node) => node.type)).toEqual([
      "actor",
      "usecase",
      "usecase",
    ]);
    expect(data.nodes[0].actorKind).toBe("human");
    expect(data.groups?.[0].label).toBe("Order Management");
    expect(data.nodes[1].group).toBe(data.groups?.[0].id);
    expect(
      data.edges
        .slice(0, 2)
        .every((edge) => !edge.start && !edge.end && !edge.dashed),
    ).toBe(true);
    expect(data.edges[2]).toMatchObject({
      label: "<<include>>",
      dashed: true,
      end: "open",
    });
  });
  it.each([
    [
      "sequenceDiagram\nparticipant A\nparticipant B\nA->>B: Request\nB-->>A: Response",
      "sequence",
    ],
    ["erDiagram\nCUSTOMER ||--o{ ORDER : places", "er"],
    ["mindmap\n  root((Project))\n    Task\n      Subtask", "mindmap"],
    [
      "gantt\ndateFormat YYYY-MM-DD\nBuild :build, 2026-12-01, 3d\nTest :after build, 2d",
      "gantt",
    ],
    ['pie\n"Ready" : 3\n"Pending" : 2', "pie"],
    [
      "xychart-beta\nx-axis [A,B]\ny-axis 0 --> 100\nbar [30,40]\nline [20,50]",
      "xy",
    ],
  ])("parses supported %s grammar", (source, kind) =>
    expect(parseDiagram(source).kind).toBe(kind));
  it("classifies actors explicitly and rejects unsupported classifications", () => {
    const data = parseDiagram(
      'usecase\nactor User <<human>>\nactor Device as "External Device" <<system>>',
    );
    expect(data.nodes.map((node) => [node.label, node.actorKind])).toEqual([
      ["User", "human"],
      ["External Device", "system"],
    ]);
    expect(() => parseDiagram("usecase\nactor Device <<unknown>>")).toThrow(
      "Unsupported use-case statement",
    );
    expect(() =>
      validateData({
        nodes: [{ id: "A", type: "usecase", label: "A", actorKind: "system" }],
        edges: [],
      }),
    ).toThrow("Actor kind");
  });
  it("rejects unsupported statements, invalid styles, unknown endpoints, circular groups and excessive input", () => {
    expect(() =>
      parseDiagram('flowchart TD\nA-->B\nclick A "https://example.com"'),
    ).toThrow("Executable interactions");
    expect(() =>
      parseDiagram(
        "flowchart TD\nA-->B\nstyle A fill:url(https://example.com)",
      ),
    ).toThrow("literal CSS colors");
    expect(() => parseDiagram("flowchart TD\nA-->B\nnot valid syntax")).toThrow(
      "Line 3",
    );
    expect(() => parseDiagram("sequenceDiagram\nloop Forever")).toThrow(
      "Unsupported sequence",
    );
    expect(() => parseDiagram("flowchart TD\n" + "A".repeat(20000))).toThrow(
      "20,000",
    );
    expect(() =>
      validateData({ nodes: [], edges: [{ from: "a", to: "b" }] }),
    ).toThrow("Unknown edge endpoint");
    expect(() =>
      validateData({
        nodes: [],
        edges: [],
        groups: [
          { id: "a", label: "A", group: "b" },
          { id: "b", label: "B", group: "a" },
        ],
      }),
    ).toThrow("Circular group");
  });
});

describe("shared native diagram styling", () => {
  const sources = [
    ["flowchart TB\nA[Start] --> B[Finish]", "A"],
    ["classDiagram\nclass A {\n+id: UUID\n}\nclass B\nA --> B", "A"],
    ["stateDiagram\n[*] --> A\nA --> B\nB --> [*]", "A"],
    [
      'activityDiagram\npartition "Service" as Lane\nstart\n:Process; as A\nstop',
      "A",
    ],
    [
      "deploymentDiagram\ndevice Host {\nartifact A\nartifact B\n}\nA --> B",
      "A",
    ],
    [
      'usecase\nactor A\nsystemBoundary System\nB("Place order")\nend\nA --- B',
      "A",
    ],
    ["sequenceDiagram\nparticipant A\nparticipant B\nA->>B: Call", "A"],
    [
      "erDiagram\nA {\nUUID id PK\n}\nB {\nUUID id PK\n}\nA ||--o{ B : owns",
      "A",
    ],
    ["mindmap\n  A((Root))\n    B[Branch]", "A"],
  ];
  for (const [source, id] of sources) {
    it("styles " + source.split("\n")[0], () => {
      const model = parseDiagram(
        source +
          "\nstyleDefault node all fill:#eeeeee,stroke:#111111\nstyleDef accent fill:#dceee3,color:#334455\napplyStyle node " +
          id +
          " accent\nstyle node " +
          id +
          " stroke:#227755\nstyle edge 0 stroke:#334499,color:#334499",
      );
      expect(model.nodes.find((node) => node.id === id)?.style).toMatchObject({
        fill: "#dceee3",
        stroke: "#227755",
        color: "#334455",
      });
      expect(model.edges[0].style).toMatchObject({
        stroke: "#334499",
        color: "#334499",
      });
    });
  }
  it("resolves group styles and specific defaults independently of order", () => {
    const model = parseDiagram(
      'deploymentDiagram\ndevice Cloud {\nnode API\nnode DB\n}\nAPI --> DB\nstyleDefault group node fill:#ddd\nstyleDefault group all fill:#eee,stroke:#333\nstyle group API header-fill:#aaccee\nstyle group "DB" fill:#ffaaff',
    );
    expect(model.groups?.find((group) => group.id === "Cloud")?.style).toEqual({
      fill: "#eee",
      stroke: "#333",
    });
    expect(model.groups?.find((group) => group.id === "API")?.style).toEqual({
      fill: "#ddd",
      stroke: "#333",
      headerFill: "#aaccee",
    });
    expect(model.groups?.find((group) => group.id === "DB")?.style?.fill).toBe(
      "#ffaaff",
    );
  });
  it("retains canonical and previously documented state headers", () => {
    expect(parseDiagram("stateDiagram\nA --> B")).toEqual(
      parseDiagram("stateDiagram-v2\nA --> B"),
    );
  });
  it("targets stable activity aliases, quoted labels, and generated node types", () => {
    const model = parseDiagram(
      'activityDiagram\npartition "Service" as Lane\nstart\nif (Valid?) then (yes) as Check\n:Approve; as Approve\nelse (no)\n:Reject;\nendif\nstop\nstyle group Lane header-fill:#aaccff\nstyle node Check fill:#ffccaa\nstyle node Approve fill:#aaffcc\nstyle node "Reject" fill:#ffaacc\nstyleDefault node start fill:#333',
    );
    expect(model.groups?.[0].style?.headerFill).toBe("#aaccff");
    expect(model.nodes.find((n) => n.id === "Check")?.style?.fill).toBe(
      "#ffccaa",
    );
    expect(model.nodes.find((n) => n.id === "Approve")?.style?.fill).toBe(
      "#aaffcc",
    );
    expect(model.nodes.find((n) => n.label === "Reject")?.style?.fill).toBe(
      "#ffaacc",
    );
    expect(model.nodes.find((n) => n.type === "start")?.style?.fill).toBe(
      "#333",
    );
  });
  it("rejects ambiguous selectors, invalid styles, and semantic connector changes", () => {
    const prefix = "stateDiagram\nA --> B\n";
    for (const style of [
      "style node Missing fill:#fff",
      "applyStyle node A missing",
      "style node A fill:url(x)",
      "style node A header-fill:var(--x)",
      "style node A stroke-width:99",
      "style edge 0 stroke-dasharray:5 5",
      "style edge 9 stroke:#fff",
      "styleDefault node unknown fill:#fff",
      "styleDef foo fill:#fff\nstyleDef foo fill:#000",
    ]) {
      expect(() => parseDiagram(prefix + style)).toThrow(/Line /);
    }
    expect(() =>
      parseDiagram(
        'mindmap\n  root((Root))\n    Same\n    Same\nstyle node "Same" fill:#fff',
      ),
    ).toThrow(/ambiguous/);
    expect(() =>
      parseDiagram("activityDiagram\nstart\n:One; as X\n:Two; as X\nstop"),
    ).toThrow(/Duplicate/);
    expect(() =>
      validateData({
        nodes: [],
        edges: [],
        groups: [{ id: "G", label: "Group", style: { headerFill: "url(x)" } }],
      }),
    ).toThrow();
  });
});
