import { expect, it } from "vitest";
import { parseDiagram } from "../src/components/diagram/parser/parseDiagram";
import { layoutGraph } from "../src/components/diagram/layout/graphLayout";
import {
  createTextMetrics,
  sizeNode,
} from "../src/components/diagram/layout/textMetrics";
import {
  connectionPort,
  relationshipPort,
} from "../src/components/diagram/layout/nodeGeometry";
import { segmentHits } from "../src/components/diagram/layout/edgeLabelLayout";
import {
  overlaps,
  relationshipEndClearance,
} from "../src/components/diagram/layout/edgeLabelLayout";
import { edgePolyline } from "../src/components/diagram/layout/edgeGeometry";
import { connectorCrossings } from "../src/components/diagram/layout/layoutOptimization";
import {
  layoutTimeline,
  timelineTaskDescription,
} from "../src/components/diagram/layout/timelineLayout";
import { layoutChart } from "../src/components/diagram/layout/chartLayout";
import { layoutSequence } from "../src/components/diagram/layout/sequenceLayout";
import type { Bounds } from "../src/components/diagram/types";
const metrics = createTextMetrics(undefined, undefined, false);
it("defaults typed and source DFDs to horizontal layout and preserves explicit vertical direction", () => {
  const data = parseDiagram(
    'dataFlowDiagram\nlevel 0\nexternal A "Customer"\nprocess P "0" "System"\nA --> P : Request',
  );
  for (const direction of [undefined, "LR", "TB"] as const) {
    const layout = layoutGraph({ ...data, direction }, metrics);
    const a = layout.nodes.find((n) => n.node.id === "A")!;
    const p = layout.nodes.find((n) => n.node.id === "P")!;
    if (direction === "TB") expect(p.y).toBeGreaterThan(a.y + a.height);
    else expect(p.x).toBeGreaterThan(a.x + a.width);
  }
});
it("routes separate opposing DFD flows without entering unrelated nodes", () => {
  const data = parseDiagram(
    'dataFlowDiagram LR\nexternal A "Customer"\nprocess P "1.0" "Process order"\nstore D1 "Orders"\nA --> P : Order details\nP --> A : Confirmation\nP --> D1 : Order record\nD1 --> P : Stored order',
  );
  const layout = layoutGraph(data, metrics);
  expect(layout.nodes).toHaveLength(3);
  expect(layout.edges).toHaveLength(4);
  for (const edge of layout.edges) {
    expect(edge.label).toBeDefined();
    for (const node of layout.nodes.filter(
      (n) => n.node.id !== edge.edge.from && n.node.id !== edge.edge.to,
    )) {
      for (let i = 1; i < edge.points.length; i++)
        expect(segmentHits(edge.points[i - 1], edge.points[i], node)).toBe(
          false,
        );
    }
  }
  expect(layout.edges[0].points).not.toEqual(
    [...layout.edges[1].points].reverse(),
  );
  const [request, confirmation] = layout.edges;
  expect(request.points).toHaveLength(2);
  expect(confirmation.points).toHaveLength(2);
  expect(request.points[0].y).toBe(request.points[1].y);
  expect(confirmation.points[0].y).toBe(confirmation.points[1].y);
  expect(Math.abs(request.points[0].y - confirmation.points[0].y)).toBeCloseTo(
    24,
  );
  expect(request.label!.y + request.label!.height).toBeLessThan(
    request.points[0].y,
  );
  expect(confirmation.label!.y).toBeGreaterThan(confirmation.points[0].y);
  for (const edge of layout.edges.slice(2)) {
    expect(edge.points).toHaveLength(2);
    expect(edge.points[0].x).toBeCloseTo(edge.points[1].x);
    expect(edge.label!.angle ?? 0).toBe(0);
  }
});
it("aligns linked DFD processes with storage below the primary flow", () => {
  const data = parseDiagram(
    'dataFlowDiagram LR\nlevel 1\nexternal A "Customer"\nexternal B "Warehouse"\nprocess P1 "1.0" "Receive order"\nprocess P2 "2.0" "Fulfill order"\nstore D1 "Orders"\nA --> P1 : Order details\nP1 --> A : Order confirmation\nP1 --> P2 : Validated order\nP1 --> D1 : Order record\nD1 --> P2 : Pending orders\nP2 --> B : Fulfillment request\nB --> P2 : Shipment status\nP2 --> D1 : Updated order',
  );
  const layout = layoutGraph(data, metrics);
  const byId = new Map(layout.nodes.map((n) => [n.node.id, n]));
  const a = byId.get("A")!,
    p1 = byId.get("P1")!,
    p2 = byId.get("P2")!,
    b = byId.get("B")!,
    store = byId.get("D1")!;
  expect(p1.x).toBeGreaterThan(a.x + a.width);
  expect(p2.x).toBeGreaterThan(p1.x + p1.width);
  expect(b.x).toBeGreaterThan(p2.x + p2.width);
  expect(p1.y + p1.height / 2).toBeCloseTo(p2.y + p2.height / 2);
  expect(store.y).toBeGreaterThan(Math.max(p1.y + p1.height, p2.y + p2.height));
  const main = layout.edges.filter(
    (e) => e.edge.from !== "D1" && e.edge.to !== "D1",
  );
  expect(main).toHaveLength(5);
  for (const edge of main) {
    expect(edge.points).toHaveLength(2);
    expect(edge.points[0].y).toBeCloseTo(edge.points[1].y);
  }
  const storage = layout.edges.filter(
    (e) => e.edge.from === "D1" || e.edge.to === "D1",
  );
  expect(storage).toHaveLength(3);
  expect(store.width).toBe(sizeNode(store.node, metrics).width);
  expect(store.x + store.width / 2).toBeCloseTo(p2.x + p2.width / 2);
  for (const edge of storage) {
    if (edge.edge.from !== "P1") {
      expect(edge.points).toHaveLength(2);
      expect(edge.points[0].x).toBeCloseTo(edge.points[1].x);
    }
    expect(edge.label!.angle ?? 0).toBe(0);
    expect(edge.label!.y).toBeGreaterThan(p1.y + p1.height);
    if (edge.edge.from !== "P1")
      expect(edge.label!.y + edge.label!.height).toBeLessThan(store.y);
  }
  const pending = storage.find((e) => e.edge.from === "D1")!;
  const updated = storage.find((e) => e.edge.from === "P2")!;
  expect(pending.points[0].x - updated.points[0].x).toBeCloseTo(24);
  expect(updated.label!.x + updated.label!.width).toBeLessThan(
    updated.points[0].x,
  );
  expect(pending.label!.x).toBeGreaterThan(pending.points[0].x);
  for (const edge of layout.edges) {
    expect(edge.label!.angle ?? 0).toBe(0);
    for (const node of layout.nodes)
      expect(overlaps(edge.label!, node)).toBe(false);
    for (const other of layout.edges.filter((e) => e !== edge)) {
      expect(overlaps(edge.label!, other.label!)).toBe(false);
      for (let i = 1; i < other.points.length; i++)
        expect(
          segmentHits(other.points[i - 1], other.points[i], edge.label!, 1),
        ).toBe(false);
    }
  }
  for (const edge of layout.edges) {
    expect(edge.curve).toBeUndefined();
    for (let i = 1; i < edge.points.length; i++) {
      expect(
        edge.points[i].x === edge.points[i - 1].x ||
          edge.points[i].y === edge.points[i - 1].y,
      ).toBe(true);
      for (const node of layout.nodes.filter(
        (n) => n.node.id !== edge.edge.from && n.node.id !== edge.edge.to,
      )) {
        expect(segmentHits(edge.points[i - 1], edge.points[i], node)).toBe(
          false,
        );
      }
    }
  }
  const mediated = layoutGraph(
    {
      ...data,
      edges: data.edges.filter((e) => e.from !== "P1" || e.to !== "P2"),
    },
    metrics,
  );
  expect(mediated.nodes.find((n) => n.node.id === "P2")!.x).toBeGreaterThan(
    mediated.nodes.find((n) => n.node.id === "P1")!.x,
  );
});
it("optimizes Release & Rollback Controller actor associations independently of declaration order", () => {
  const source = `usecase
direction LR
actor Developer
actor ReleaseManager
actor GitRegistry as "Git & Artifact Registry" <<system>>
actor TelemetrySink as "Metrics & Alerts" <<system>>
systemBoundary "Release & Rollback Controller"
    TriggerDeploy("Trigger deployment")
    PromoteRelease("Promote release to production")
    RunChecks("Run pre-flight & health checks")
    StreamStatus("Publish rollout telemetry")
    RollbackRelease("Execute automated rollback")
    ApproveOverride("Approve manual canary override")
end
Developer --- TriggerDeploy
ReleaseManager --- PromoteRelease
ReleaseManager --- ApproveOverride
GitRegistry --- TriggerDeploy
GitRegistry --- PromoteRelease
TelemetrySink --- StreamStatus
TriggerDeploy ..> RunChecks : <<include>>
PromoteRelease ..> RunChecks : <<include>>
RunChecks ..> StreamStatus : <<include>>
PromoteRelease ..> RollbackRelease : <<extend>>
RollbackRelease ..> ApproveOverride : <<extend>>`;
  const data = parseDiagram(source);
  const layout = layoutGraph(data, metrics);
  const shuffled = layoutGraph(
    {
      ...data,
      nodes: [...data.nodes].reverse(),
      edges: [...data.edges].reverse(),
    },
    metrics,
  );
  const positions = (result: typeof layout) =>
    Object.fromEntries(
      result.nodes.map(({ node, x, y }) => [node.id, { x, y }]),
    );
  expect(positions(shuffled)).toEqual(positions(layout));
  for (const result of [layout, shuffled]) {
    expect(result.edges).toHaveLength(11);
    expect(connectorCrossings(result.edges)).toBeLessThanOrEqual(1);
    const boundary = result.groups[0];
    for (const actor of result.nodes.filter(
      (node) => node.node.type === "actor",
    )) {
      if (actor.node.actorKind === "system")
        expect(actor.x).toBeGreaterThan(boundary.x + boundary.width);
      else expect(actor.x + actor.width).toBeLessThan(boundary.x);
    }
    for (const edge of result.edges) {
      expect(edge.points).toHaveLength(2);
      for (const node of result.nodes.filter(
        (node) => ![edge.edge.from, edge.edge.to].includes(node.node.id),
      )) {
        expect(
          segmentHits(edge.points[0], edge.points[1], node, 0),
          edge.edge.from + " to " + edge.edge.to + " crosses " + node.node.id,
        ).toBe(false);
      }
      if (edge.label) {
        for (const other of result.edges.filter((other) => other !== edge)) {
          expect(
            segmentHits(other.points[0], other.points[1], edge.label, 1),
            edge.edge.from + " badge crosses " + other.edge.from,
          ).toBe(false);
          if (other.label)
            expect(overlaps(edge.label, other.label, 2)).toBe(false);
        }
      }
    }
  }
});
it("separates converging Task Board dependencies from unrelated use cases", () => {
  const data = parseDiagram(`usecase
direction LR
actor Member
actor Sync as "Board Sync Service" <<system>>
systemBoundary "Task Board"
  Create("Create task")
  Move("Move task across columns")
  Filter("Filter or search tasks")
  Persist("Persist board state")
end
Member --- Create
Member --- Move
Member --- Filter
Create ..> Persist : <<include>>
Move ..> Persist : <<include>>
Persist --- Sync`);
  const layout = layoutGraph(data, metrics);
  const cases = layout.nodes.filter((node) => node.node.type === "usecase");
  const dependencies = layout.edges.filter((edge) => edge.edge.dashed);
  expect(dependencies).toHaveLength(2);
  for (const edge of dependencies) {
    expect(edge.points).toHaveLength(2);
    for (const other of cases.filter(
      (node) => ![edge.edge.from, edge.edge.to].includes(node.node.id),
    ))
      expect(
        segmentHits(edge.points[0], edge.points[1], other, 0),
        edge.edge.from + " crosses " + other.node.id,
      ).toBe(false);
    for (const other of layout.edges.filter((other) => other !== edge))
      expect(
        segmentHits(other.points[0], other.points[1], edge.label!, 1),
        edge.edge.from + " badge crosses " + other.edge.from,
      ).toBe(false);
  }
  expect(overlaps(dependencies[0].label!, dependencies[1].label!, 4)).toBe(
    false,
  );
  expect(layoutGraph(data, metrics)).toEqual(layout);
});

it.each([
  "include",
  "extend",
])("reserves room around the %s label in the Order Management example", (relation) => {
  const data = parseDiagram(`usecase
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
Order ..> Login : <<${relation}>>`);
  const layout = layoutGraph(data, metrics);
  const edge = layout.edges.find((edge) => edge.edge.label)!;
  expect(edge.points).toHaveLength(2);
  const [a, b] = edge.points;
  const label = edge.label!;
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const projection =
    ((label.x + label.width / 2 - a.x) * (b.x - a.x) +
      (label.y + label.height / 2 - a.y) * (b.y - a.y)) /
    length;
  expect(projection - label.width / 2).toBeGreaterThanOrEqual(20);
  expect(length - projection - label.width / 2).toBeGreaterThanOrEqual(30);
  for (const other of layout.edges)
    expect(segmentHits(other.points[0], other.points[1], label, 1)).toBe(false);
});

it("prefers a single vertical column for a clear dependency chain even when declared out of order", () => {
  const layout = layoutGraph(
    parseDiagram(`usecase
systemBoundary "Workflow"
  A("First")
  C("Third")
  E("Fifth")
  B("Second")
  D("Fourth")
end
A ..> B : <<include>>
B ..> C : <<include>>
C ..> D : <<include>>
D ..> E : <<include>>`),
    metrics,
  );
  const cases = layout.nodes.filter((node) => node.node.type === "usecase");
  expect(new Set(cases.map((node) => node.x + node.width / 2)).size).toBe(1);
  for (const edge of layout.edges) {
    for (const node of cases.filter(
      (node) => ![edge.edge.from, edge.edge.to].includes(node.node.id),
    ))
      expect(segmentHits(edge.points[0], edge.points[1], node, 0)).toBe(false);
  }
});

it.each([
  "stateDiagram",
  "flowchart TD",
  "classDiagram",
])("separates labeled bidirectional relationships in %s", (kind) => {
  const source =
    kind === "stateDiagram"
      ? `stateDiagram
[*] --> Draft
Draft --> Review : Submit
Review --> Draft : Revise
Review --> Approved : Accept
Approved --> [*]`
      : kind === "flowchart TD"
        ? `flowchart TD
A[Draft] -->|Submit| B[Review]
B -->|Revise| A
B -->|Accept| C[Approved]`
        : `classDiagram
class Draft
class Review
Draft --> Review : Submit
Review --> Draft : Revise`;
  const layout = layoutGraph(parseDiagram(source), metrics);
  const submit = layout.edges.find((edge) => edge.edge.label === "Submit")!;
  const revise = layout.edges.find((edge) => edge.edge.label === "Revise")!;
  expect(overlaps(submit.label!, revise.label!, 4)).toBe(false);
  for (const [edge, other] of [
    [submit, revise],
    [revise, submit],
  ]) {
    const points = edgePolyline(other);
    for (let i = 1; i < points.length; i++)
      expect(
        segmentHits(points[i - 1], points[i], edge.label!, 2),
        kind + " " + edge.edge.label,
      ).toBe(false);
    for (const node of layout.nodes)
      expect(overlaps(edge.label!, node, 2)).toBe(false);
  }
});
it("places activity nodes in equal-height swimlanes with global flow ranks and distinct parallel branches", () => {
  const data = parseDiagram(`activityDiagram
|Customer|
start
:Submit order;
|Service|
fork
  :Validate;
fork again
  |Customer|
  :Review;
end fork
|Customer|
:Receive result;
stop`);
  const result = layoutGraph(data, metrics);
  expect(result.groups).toHaveLength(2);
  const [customer, service] = result.groups;
  expect(customer.x + customer.width).toBe(service.x);
  expect(customer.y).toBe(service.y);
  expect(customer.height).toBe(service.height);
  for (const node of result.nodes) {
    const lane = result.groups.find((g) => g.group.id === node.node.group)!;
    expect(node.x).toBeGreaterThan(lane.x);
    expect(node.x + node.width).toBeLessThan(lane.x + lane.width);
    expect(node.y).toBeGreaterThan(lane.y);
    expect(node.y + node.height).toBeLessThan(lane.y + lane.height);
  }
  const fork = result.nodes.find((n) => n.node.type === "fork")!;
  const join = result.nodes.find((n) => n.node.type === "join")!;
  const branches = result.nodes.filter((n) =>
    ["Validate", "Review"].includes(n.node.label),
  );
  expect(branches[0].y).toBe(branches[1].y);
  expect(branches.every((n) => n.y > fork.y && n.y < join.y)).toBe(true);
  expect(result.edges).toHaveLength(data.edges.length);
});
it.each([
  "",
  "|Service|\n",
])("gives wide activity decisions one-bend approaches (%s)", (lane) => {
  const data = parseDiagram(`activityDiagram
${lane}start
if (Is the payment valid and ready to reserve?) then (yes)
  :Reserve inventory;
else (no)
  :Request payment update;
endif
stop`);
  const result = layoutGraph(data, metrics);
  const decision = result.nodes.find((node) => node.node.type === "decision")!;
  const branches = result.edges.filter(
    (edge) => edge.edge.from === decision.node.id,
  );
  expect(branches).toHaveLength(2);
  for (const edge of branches) {
    const target = result.nodes.find((node) => node.node.id === edge.edge.to)!;
    expect(edge.points).toHaveLength(3);
    expect(edge.points.at(-1)!.x).toBeCloseTo(target.x + target.width / 2);
    expect(edge.points.at(-1)!.y).toBeCloseTo(target.y);
  }
});
it("ranks activity loop returns above their source and avoids unrelated nodes", () => {
  const result = layoutGraph(
    parseDiagram(`activityDiagram
|Service|
start
while (More?)
  :Process;
endwhile
stop`),
    metrics,
  );
  const source = result.nodes.find((node) => node.node.label === "Process")!;
  const target = result.nodes.find((node) => node.node.type === "merge")!;
  const edge = result.edges.find(
    (edge) =>
      edge.edge.from === source.node.id && edge.edge.to === target.node.id,
  )!;
  expect(target.y).toBeLessThan(source.y);
  for (const node of result.nodes.filter(
    (node) => node !== source && node !== target,
  )) {
    expect(
      edge.points
        .slice(1)
        .some((point, index) =>
          segmentHits(edge.points[index], point, node, 1),
        ),
    ).toBe(false);
  }
});
it("contains deployed artifacts in their nested execution environments", () => {
  const data = parseDiagram(`deploymentDiagram
device Client
device Server {
 environment Runtime {
  artifact API
 }
}
Client --- Server : HTTPS`);
  const result = layoutGraph(data, metrics);
  const runtime = result.groups.find((g) => g.group.id === "Runtime")!;
  const server = result.groups.find((g) => g.group.id === "Server")!;
  const client = result.groups.find((g) => g.group.id === "Client")!;
  const artifact = result.nodes[0];
  for (const [inner, outer] of [
    [artifact, runtime],
    [runtime, server],
  ]) {
    expect(inner.x).toBeGreaterThan(outer.x);
    expect(inner.y).toBeGreaterThan(outer.y);
    expect(inner.x + inner.width).toBeLessThan(outer.x + outer.width);
    expect(inner.y + inner.height).toBeLessThan(outer.y + outer.height);
  }
  expect(overlaps(client, server)).toBe(false);
  expect(result.edges[0].label).toBeDefined();
});
it("spreads a branching order-book boundary in two dimensions without routing through unrelated use cases", () => {
  const data = parseDiagram(`usecase
direction LR
actor Trader
actor MarketFeed <<system>>
actor RiskEngine <<system>>
actor ClearingOps
systemBoundary "Order Book & Matching Engine"
  Submit("Submit limit / market order")
  Cancel("Cancel or modify open order")
  Match("Match bids and asks (price-time)")
  Publish("Publish L1/L2 market data & fills")
  Risk("Enforce pre-trade risk & margin")
  Halt("Halt or resume trading symbol")
  Audit("Emit deterministic order audit log")
end
Trader --- Submit
Trader --- Cancel
MarketFeed --- Publish
RiskEngine --- Risk
RiskEngine --- Halt
ClearingOps --- Audit
Submit ..> Match : <<include>>
Submit ..> Risk : <<include>>
Cancel ..> Match : <<include>>
Match ..> Publish : <<include>>
Risk ..> Halt : <<extend>>
Publish ..> Audit : <<include>>`);
  const result = layoutGraph(data, metrics);
  const cases = result.nodes.filter((node) => node.node.type === "usecase");
  const boundary = result.groups[0];
  expect(
    new Set(cases.map((node) => node.x + node.width / 2)).size,
  ).toBeGreaterThan(1);
  expect(
    new Set(cases.map((node) => node.y + node.height / 2)).size,
  ).toBeGreaterThan(1);
  expect(boundary.height).toBeLessThan(7 * 50 + 6 * 64 + 100);
  for (const [i, node] of cases.entries()) {
    expect(node.x).toBeGreaterThan(boundary.x);
    expect(node.y).toBeGreaterThan(boundary.y);
    expect(node.x + node.width).toBeLessThan(boundary.x + boundary.width);
    expect(node.y + node.height).toBeLessThan(boundary.y + boundary.height);
    for (const other of cases.slice(i + 1))
      expect(overlaps(node, other)).toBe(false);
  }
  const dependencies = result.edges.filter((edge) => edge.edge.dashed);
  expect(dependencies).toHaveLength(6);
  for (const edge of dependencies) {
    expect(edge.points).toHaveLength(2);
    expect(edge.curve).toBeUndefined();
    for (const node of cases.filter(
      (node) =>
        node.node.id !== edge.edge.from && node.node.id !== edge.edge.to,
    )) {
      expect(
        segmentHits(edge.points[0], edge.points[1], node, 0),
        edge.edge.from + " to " + edge.edge.to + " crosses " + node.node.id,
      ).toBe(false);
    }
  }
  for (const actor of result.nodes.filter(
    (node) => node.node.type === "actor",
  )) {
    if (actor.node.actorKind === "system")
      expect(actor.x).toBeGreaterThan(boundary.x + boundary.width);
    else expect(actor.x + actor.width).toBeLessThan(boundary.x);
  }
  expect(layoutGraph(data, metrics)).toEqual(result);
});
it("keeps payment-system dependency labels and nested headings clear of straight connectors", () => {
  const layout = layoutGraph(
    parseDiagram(`usecase
direction LR
actor Merchant
actor Cardholder
actor ClearingHouse
actor RiskOps
actor ComplianceAuditor

systemBoundary "Multi-Region Payment & Settlement Core"
    systemBoundary "Ingestion & Authorization"
        Authorize("Authorize payment (idempotent)")
        Tokenize("Tokenize & validate credentials")
        EvaluateRisk("Score fraud & velocity risk")
    end
    systemBoundary "Ledger, Routing & Settlement"
        RouteTx("Route across active regions")
        CommitLedger("Commit double-entry ledger")
        SettleBatch("Execute clearing settlement")
        Reconcile("Reconcile bank & ledger drift")
    end
    systemBoundary "Disputes & Governance"
        HandleChargeback("Process dispute & chargeback")
        FailoverRegion("Trigger regional failover")
        AuditTrail("Export immutable audit trail")
    end
end

Cardholder --- Authorize
Merchant --- Authorize
Merchant --- HandleChargeback
ClearingHouse --- SettleBatch
ClearingHouse --- Reconcile
ClearingHouse --- HandleChargeback
RiskOps --- EvaluateRisk
RiskOps --- FailoverRegion
ComplianceAuditor --- AuditTrail

Authorize ..> Tokenize : <<include>>
Authorize ..> EvaluateRisk : <<include>>
Authorize ..> RouteTx : <<include>>
RouteTx ..> CommitLedger : <<include>>
Authorize ..> FailoverRegion : <<extend>>
SettleBatch ..> Reconcile : <<include>>
HandleChargeback ..> CommitLedger : <<include>>`),
    metrics,
  );
  expect(layout.edges).toHaveLength(16);
  for (const group of layout.groups) {
    const width = metrics.width(group.group.label, 600) + 16;
    const box = {
      x: group.x + (group.labelX ?? group.width / 2) - width / 2,
      y: group.y + 5,
      width,
      height: metrics.lineHeight + 10,
    };
    for (const edge of layout.edges)
      expect(
        segmentHits(edge.points[0], edge.points[1], box, 0),
        group.group.label + " " + edge.edge.from + " to " + edge.edge.to,
      ).toBe(false);
  }
  const labeledEdges = layout.edges.filter((edge) => edge.label);
  const labels = labeledEdges.map((edge) => edge.label!);
  expect(labels).toHaveLength(7);
  for (let i = 0; i < labels.length; i++) {
    for (const other of labels.slice(i + 1))
      expect(overlaps(labels[i], other, 4)).toBe(false);
    const edge = labeledEdges[i];
    for (const other of layout.edges)
      expect(
        segmentHits(other.points[0], other.points[1], labels[i], 1),
        edge.edge.from + " label crosses " + other.edge.from,
      ).toBe(false);
    for (const node of layout.nodes)
      expect(
        overlaps(labels[i], node),
        "badge " + i + " overlaps " + node.node.id,
      ).toBe(false);
  }
  expect(
    layout.edges.every((edge) => edge.points.length === 2 && !edge.curve),
  ).toBe(true);
});
it("centers both ends of a flowchart return edge on otherwise unused card faces", () => {
  const result = layoutGraph(
    parseDiagram(
      "flowchart TD\nA[Start Process] --> B{Is Valid?}\nB -->|Yes| C[Save Data]\nB -->|No| D[Show Error]\nC --> E((End))\nD --> A",
    ),
    metrics,
  );
  const edge = result.edges.find(
    (item) => item.edge.from === "D" && item.edge.to === "A",
  )!;
  const from = result.nodes.find((item) => item.node.id === "D")!;
  const to = result.nodes.find((item) => item.node.id === "A")!;
  expect(edge.points[0].y).toBeCloseTo(from.y + from.height / 2);
  expect(edge.points.at(-1)!.y).toBeCloseTo(to.y + to.height / 2);
  expect(edge.points[0].x).toBeGreaterThan(from.x + from.width / 2);
  expect(edge.points.at(-1)!.x).toBeGreaterThan(to.x + to.width / 2);
});
it("uses nonoverlapping whole-day timeline ticks and a readable date range", () => {
  const data = parseDiagram(
    "gantt\ndateFormat YYYY-MM-DD\nsection Design\nSpecification :done, spec, 2026-12-01, 3d\nsection Development\nBuild :active, build, after spec, 7d\nTest :test, after build, 3d\nRelease :milestone, release, after test, 0d",
  );
  const result = layoutTimeline(data.tasks!, metrics);
  expect(result.rangeLabel).toContain("2026");
  expect(result.mode).toBe("day");
  expect(result.groups.map((group) => group.label)).toEqual(["December 2026"]);
  expect(result.ticks.map((tick) => tick.label)).toEqual(
    Array.from({ length: 14 }, (_, i) => String(i + 1)),
  );
  expect(
    result.ticks.filter((tick) => tick.weekend).map((tick) => tick.label),
  ).toEqual(["5", "6", "12", "13"]);
  expect(
    result.ticks.every(
      (tick) => tick.date % 86400000 === 0 && !tick.label.includes("2026"),
    ),
  ).toBe(true);
  for (let i = 1; i < result.ticks.length; i++) {
    const a = result.ticks[i - 1],
      b = result.ticks[i];
    expect(b.x - a.x).toBeGreaterThan(
      (metrics.width(a.label) + metrics.width(b.label)) / 2 + 8,
    );
  }
  expect(result.rows.map((row) => row.duration)).toEqual([3, 7, 3, 0]);
  for (const row of result.rows) {
    expect(row.x).toBeCloseTo(
      result.ticks.find((tick) => tick.date === row.task.start)!.x,
    );
    expect(row.endX).toBeCloseTo(
      result.ticks.find((tick) => tick.date === row.task.end)!.x,
    );
  }
  expect(timelineTaskDescription(data.tasks![1])).toContain("Duration: 7 days");
  expect(timelineTaskDescription(data.tasks![1])).toContain(
    "End: Dec 11, 2026 (exclusive)",
  );
  expect(timelineTaskDescription(data.tasks![3])).toContain(
    "Dec 14, 2026 (milestone)",
  );
});
it("groups actual calendar months and uses leap days, Monday weeks and variable-length months", () => {
  const task = (start: string, end: string) => ({
    id: "t",
    label: "Task",
    start: Date.parse(start),
    end: Date.parse(end),
  });
  const leap = layoutTimeline([task("2028-02-27", "2028-03-02")], metrics);
  expect(leap.groups.map((group) => group.label)).toEqual([
    "February 2028",
    "March 2028",
  ]);
  expect(leap.ticks.map((tick) => tick.label)).toEqual([
    "27",
    "28",
    "29",
    "1",
    "2",
  ]);
  const weekly = layoutTimeline([task("2026-12-03", "2027-02-15")], metrics);
  expect(weekly.mode).toBe("week");
  expect(
    weekly.ticks.every(
      (tick) =>
        new Date(tick.date).getUTCDay() === 1 &&
        tick.end - tick.date === 7 * 86400000,
    ),
  ).toBe(true);
  const monthly = layoutTimeline([task("2027-01-15", "2027-09-01")], metrics);
  expect(monthly.mode).toBe("month");
  expect(monthly.ticks[0].label).toBe("Jan");
  expect(monthly.ticks[0].width / monthly.ticks[1].width).toBeCloseTo(31 / 28);
  expect(
    monthly.ticks.every((tick) => new Date(tick.date).getUTCDate() === 1),
  ).toBe(true);
});
it("uses readable XY ticks, retains axis title and reserves plot space", () => {
  const data = parseDiagram(
    'xychart-beta\nx-axis [Jan,Feb,Mar,Apr,May]\ny-axis "Requests" 0 --> 100\nbar [30,52,45,76,88]\nline [25,45,60,75,90]',
  );
  expect(data.chart?.yAxisTitle).toBe("Requests");
  const result = layoutChart(data.chart!, metrics);
  expect(result.ticks).toEqual([0, 25, 50, 75, 100]);
  expect(result.legend).toHaveLength(2);
  expect(result.y(0)).toBe(result.plot.y + result.plot.height);
  expect(result.y(100)).toBe(result.plot.y);
});
it("retains sequence request and response semantics with compact spacing", () => {
  const data = parseDiagram(
    "sequenceDiagram\nactor User\nparticipant API\nUser->>API: Request\nAPI-->>User: Response",
  );
  expect(data.edges.map((edge) => [edge.end, edge.dashed])).toEqual([
    ["arrow", false],
    ["open", true],
  ]);
  const result = layoutSequence(data, metrics);
  expect(
    result.nodes[1].x - result.nodes[0].x - result.nodes[0].width,
  ).toBeLessThan(160);
  expect(
    result.edges[1].points[0].y - result.edges[0].points[0].y,
  ).toBeLessThan(76);
});
it("keeps incoming and outgoing ports distinct on the same card", () => {
  const result = layoutGraph(
    parseDiagram(
      "flowchart TD\nA[Start]-->B{Valid?}\nB-->|Yes|C[Save]\nB-->|No|D[Show Error]\nD-->A\nC-->D",
    ),
    metrics,
  );
  const ports = result.edges.flatMap((edge) => [
    ...(edge.edge.from === "D" ? [edge.points[0]] : []),
    ...(edge.edge.to === "D" ? [edge.points.at(-1)!] : []),
  ]);
  expect(ports).toHaveLength(3);
  for (let i = 0; i < ports.length; i++)
    for (const other of ports.slice(i + 1))
      expect(
        Math.hypot(ports[i].x - other.x, ports[i].y - other.y),
      ).toBeGreaterThan(10);
});
it("keeps class multiplicities close to clear, straight relationship endpoints", () => {
  const result = layoutGraph(
    parseDiagram(`classDiagram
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
User "1" *-- "0..*" Order : places`),
    metrics,
  );
  const edge = result.edges.find((edge) => edge.edge.label === "places")!;
  expect(edge.points).toHaveLength(2);
  const [start, end] = edge.points;
  expect(start.x).toBeCloseTo(end.x);
  expect(edge.startLabel!.y - start.y).toBeGreaterThanOrEqual(12);
  expect(edge.startLabel!.y - start.y).toBeLessThanOrEqual(24);
  expect(end.y - edge.endLabel!.y - edge.endLabel!.height).toBeLessThanOrEqual(
    12,
  );
  for (const box of [edge.startLabel!, edge.endLabel!]) {
    expect(box).toBeDefined();
    expect(box.angle ?? 0).toBe(0);
    expect(overlaps(box, edge.label!, 4)).toBe(false);
    for (const node of result.nodes) expect(overlap(box, node)).toBe(false);
    for (const other of result.edges)
      for (let i = 1; i < other.points.length; i++)
        expect(segmentHits(other.points[i - 1], other.points[i], box, 2)).toBe(
          false,
        );
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.y + box.height).toBeLessThanOrEqual(result.height);
  }
});
it.each([
  ["classDiagram", "class A\nclass B\nA --> B : "],
  ["stateDiagram", "A --> B : "],
  ["usecase", 'systemBoundary "System"\nA("A")\nB("B")\nend\nA ..> B : '],
  ["deploymentDiagram", "device A\ndevice B\nA --> B : "],
])("reserves a straight corridor for long plain labels in %s", (header, source) => {
  const data = parseDiagram(
    header + "\n" + source + "synchronizes outstanding transaction records",
  );
  const result = layoutGraph(data, metrics);
  const edge = result.edges[0];
  expect(edge.points).toHaveLength(2);
  const [a, b] = edge.points;
  expect(Math.hypot(b.x - a.x, b.y - a.y)).toBeGreaterThanOrEqual(
    edge.label!.width + relationshipEndClearance * 2,
  );
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const label = edge.label!;
  const projection =
    ((label.x + label.width / 2 - a.x) * (b.x - a.x) +
      (label.y + label.height / 2 - a.y) * (b.y - a.y)) /
    length;
  expect(projection - label.width / 2).toBeGreaterThanOrEqual(
    relationshipEndClearance,
  );
  expect(length - projection - label.width / 2).toBeGreaterThanOrEqual(
    relationshipEndClearance,
  );
  expect(segmentHits(a, b, edge.label!, 1)).toBe(false);
  for (const node of result.nodes)
    expect(overlaps(edge.label!, node, 2)).toBe(false);
});
it.each([
  "flowchart LR\nA[Start] -->|synchronizes outstanding transaction records| B[End]",
  "erDiagram\nA ||--o{ B : synchronizes outstanding transaction records",
])("reserves room on either side of relationship cards (%s)", (source) => {
  const result = layoutGraph(parseDiagram(source), metrics);
  const edge = result.edges[0];
  expect(edge.points).toHaveLength(2);
  const [a, b] = edge.points;
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const label = edge.label!;
  const half =
    (Math.abs(b.x - a.x) * label.width + Math.abs(b.y - a.y) * label.height) /
    (2 * length);
  const projection =
    ((label.x + label.width / 2 - a.x) * (b.x - a.x) +
      (label.y + label.height / 2 - a.y) * (b.y - a.y)) /
    length;
  expect(projection - half).toBeGreaterThanOrEqual(relationshipEndClearance);
  expect(length - projection - half).toBeGreaterThanOrEqual(
    relationshipEndClearance,
  );
});
it("reserves room around sequence messages in either direction and on self loops", () => {
  const result = layoutSequence(
    parseDiagram(`sequenceDiagram
participant A
participant B
A->>B: Synchronize outstanding transaction records
B-->>A: Confirm outstanding transaction records
A->>A: Synchronize outstanding transaction records`),
    metrics,
  );
  for (const edge of result.edges) {
    const [a, b] = edge.points;
    const label = edge.label!;
    expect(label.x - Math.min(a.x, b.x)).toBeGreaterThanOrEqual(
      relationshipEndClearance,
    );
    expect(Math.max(a.x, b.x) - label.x - label.width).toBeGreaterThanOrEqual(
      relationshipEndClearance,
    );
  }
});
it("places cardinality markers directly against straight entity faces", () => {
  const entity = {
    x: 20,
    y: 30,
    width: 140,
    height: 100,
    node: { id: "A", label: "A", type: "entity" as const },
  };
  expect(relationshipPort(entity, "left", 0, "zero-many")).toEqual({
    x: 20,
    y: 80,
  });
  expect(relationshipPort(entity, "right", 0, "one-many")).toEqual({
    x: 160,
    y: 80,
  });
  expect(relationshipPort(entity, "top", 0, "one")).toEqual({ x: 90, y: 30 });
  expect(relationshipPort(entity, "bottom", 0, "zero-one")).toEqual({
    x: 90,
    y: 130,
  });
  expect(
    relationshipPort(entity, "right", 1, "zero-many").y,
  ).toBeLessThanOrEqual(130 - 14 - 7.5);
  expect(relationshipPort(entity, "left", 0, "arrow").x).toBe(20);
  const layout = layoutGraph(
    parseDiagram("erDiagram\nA ||--o{ B : contains\nA ||..|{ C : references"),
    metrics,
  );
  for (const edge of layout.edges) {
    for (const [id, point] of [
      [edge.edge.from, edge.points[0]],
      [edge.edge.to, edge.points.at(-1)!],
    ] as const) {
      const node = layout.nodes.find((node) => node.node.id === id)!;
      expect(
        Math.min(
          Math.abs(point.x - node.x),
          Math.abs(point.x - node.x - node.width),
          Math.abs(point.y - node.y),
          Math.abs(point.y - node.y - node.height),
        ),
      ).toBeCloseTo(0);
    }
  }
});
const overlap = (a: Bounds, b: Bounds) =>
  a.x < b.x + b.width &&
  a.x + a.width > b.x &&
  a.y < b.y + b.height &&
  a.y + a.height > b.y;
it.each([
  "TB",
  "BT",
  "LR",
  "RL",
])("lays out branching graphs and cycles without overlapping nodes in %s", (direction) => {
  const model = parseDiagram(
    "flowchart " +
      direction +
      "\nA[Start]-->B{Valid?}\nB-->|Yes|C[Save]\nB-->|No|D[Error]\nD-->A\nC-->E((End))",
  );
  const layout = layoutGraph(model, metrics);
  expect(layout.edges).toHaveLength(model.edges.length);
  for (let i = 0; i < layout.nodes.length; i++) {
    const node = layout.nodes[i];
    expect(node.x).toBeGreaterThanOrEqual(0);
    expect(node.x + node.width).toBeLessThanOrEqual(layout.width);
    for (const other of layout.nodes.slice(i + 1))
      expect(overlap(node, other)).toBe(false);
  }
  for (const edge of layout.edges) {
    expect(edge.points.length).toBeGreaterThanOrEqual(2);
    if (!edge.curve) {
      for (let i = 1; i < edge.points.length; i++) {
        const a = edge.points[i - 1],
          b = edge.points[i];
        expect(a.x === b.x || a.y === b.y).toBe(true);
      }
    }
    if (edge.label)
      for (const node of layout.nodes)
        expect(overlap(edge.label, node)).toBe(false);
  }
  const a = layout.nodes.find((node) => node.node.id === "A")!,
    b = layout.nodes.find((node) => node.node.id === "B")!;
  if (direction === "TB") expect(b.y).toBeGreaterThan(a.y);
  if (direction === "BT") expect(b.y).toBeLessThan(a.y);
  if (direction === "LR") expect(b.x).toBeGreaterThan(a.x);
  if (direction === "RL") expect(b.x).toBeLessThan(a.x);
});
it("keeps nested group bounds and nodes contained, with vertical use-case alignment", () => {
  const layout = layoutGraph(
    parseDiagram(
      'usecase\nactor User\nsystemBoundary "App"\nA("Sign in")\nB("Save data")\nend\nUser-->A\nUser-->B',
    ),
    metrics,
  );
  const group = layout.groups[0];
  const a = layout.nodes.find((node) => node.node.id === "A")!,
    b = layout.nodes.find((node) => node.node.id === "B")!;
  expect(a.x + a.width / 2).toBeCloseTo(b.x + b.width / 2);
  expect(a.y + a.height).toBeLessThan(b.y);
  for (const node of [a, b]) {
    expect(node.x).toBeGreaterThan(group.x);
    expect(node.x + node.width).toBeLessThan(group.x + group.width);
    expect(node.y + node.height).toBeLessThan(group.y + group.height);
  }
});

it("separates decision branches and keeps badges away from unrelated lines", () => {
  const layout = layoutGraph(
    parseDiagram(
      "flowchart TD\nA[Start Process] --> B{Is Valid?}\nB -->|Yes| C[Save Data]\nB -->|No| D[Show Error]\nC --> E((End))\nD --> A",
    ),
    metrics,
  );
  const yes = layout.edges.find((edge) => edge.edge.label === "Yes")!;
  const no = layout.edges.find((edge) => edge.edge.label === "No")!;
  const decision = layout.nodes.find((node) => node.node.id === "B")!;
  expect(yes.points[0].x).toBeLessThan(decision.x + decision.width / 2);
  expect(no.points[0].x).toBeGreaterThan(decision.x + decision.width / 2);
  expect(yes.label!.x + yes.label!.width + 24).toBeLessThan(no.label!.x);
  for (const edge of [yes, no]) {
    for (const other of layout.edges.filter((other) => other !== edge)) {
      const points = edgePolyline(other);
      for (let i = 1; i < points.length; i++)
        expect(segmentHits(points[i - 1], points[i], edge.label!, 4)).toBe(
          false,
        );
    }
    const target = layout.nodes.find((node) => node.node.id === edge.edge.to)!;
    expect(edge.points.at(-1)!.y).toBeCloseTo(target.y);
  }
});

it("attaches offset ports to ellipse outlines and actor torsos instead of rectangular bounds", () => {
  const ellipse = {
    x: 100,
    y: 50,
    width: 160,
    height: 60,
    node: { id: "A", type: "usecase" as const, label: "A" },
  };
  const port = connectionPort(ellipse, "left", 0.42, 3);
  expect(
    ((port.x + 3 - 180) / 80) ** 2 + ((port.y - 80) / 30) ** 2,
  ).toBeCloseTo(1);
  const actor = {
    x: 20,
    y: 40,
    width: 100,
    height: 82,
    node: { id: "U", type: "actor" as const, label: "User" },
  };
  expect(connectionPort(actor, "right")).toEqual({ x: 70, y: 72 });
});

it("uses smooth cubic branches on the two-option horizontal flowchart", () => {
  const layout = layoutGraph(
    parseDiagram(
      "flowchart LR\nA([Start]) --> B{Decision}\nB --> C[Option A]\nB --> D[Option B]",
    ),
    metrics,
  );
  const branches = layout.edges.filter((edge) => edge.edge.from === "B");
  expect(branches).toHaveLength(2);
  for (const branch of branches) {
    expect(branch.curve).toBeDefined();
    const points = edgePolyline(branch);
    for (const node of layout.nodes.filter(
      (node) => ![branch.edge.from, branch.edge.to].includes(node.node.id),
    )) {
      for (let i = 1; i < points.length; i++) {
        expect(segmentHits(points[i - 1], points[i], node, 2)).toBe(false);
      }
    }
    expect(branch.curve![1].y).toBeCloseTo(branch.points.at(-1)!.y);
  }
  expect(branches[0].points[0].y).toBeLessThan(branches[1].points[0].y);
});

it("draws SillHa actor associations as straight torso-to-ellipse lines without markers", () => {
  const model = parseDiagram(`usecase
direction LR
actor User
actor Device as "SillHa Device" <<system>>
systemBoundary "SillHa Mobile App"
    Connect("Connect to SillHa Device")
    Start("Start Saliva Test")
    Receive("Receive Measurement Data")
    View("View Test Result")
end
User --> Connect
User --- Start
User --- View
Start ..> Receive : <<include>>
Receive --- Device`);
  const layout = layoutGraph(model, metrics);
  const nodes = new Map(layout.nodes.map((node) => [node.node.id, node]));
  const boundary = layout.groups[0];
  expect(nodes.get("User")!.x + nodes.get("User")!.width).toBeLessThan(
    boundary.x,
  );
  expect(nodes.get("Device")!.x).toBeGreaterThan(boundary.x + boundary.width);
  const associations = layout.edges.filter((edge) => !edge.edge.dashed);
  expect(associations).toHaveLength(4);
  for (const association of associations) {
    const from = nodes.get(association.edge.from)!;
    const to = nodes.get(association.edge.to)!;
    const actorFirst = from.node.type === "actor";
    const actor = actorFirst ? from : to;
    const ellipse = actorFirst ? to : from;
    expect(association.points).toHaveLength(2);
    expect(association.curve).toBeUndefined();
    expect(association.edge.start).toBeUndefined();
    expect(association.edge.end).toBeUndefined();
    const torso = association.points[actorFirst ? 0 : 1];
    const rim = association.points[actorFirst ? 1 : 0];
    expect(torso.x).toBeCloseTo(actor.x + actor.width / 2);
    expect(torso.y).toBeCloseTo(actor.y + 32);
    expect(
      ((rim.x - ellipse.x - ellipse.width / 2) / (ellipse.width / 2)) ** 2 +
        ((rim.y - ellipse.y - ellipse.height / 2) / (ellipse.height / 2)) ** 2,
    ).toBeCloseTo(1);
  }
  expect(
    layout.edges.find((edge) => edge.edge.label === "<<include>>")?.edge,
  ).toMatchObject({ dashed: true, end: "open" });
  expect(
    layout.edges.every((edge) => edge.points.length === 2 && !edge.curve),
  ).toBe(true);
});

it("keeps all use-case relationships straight across nested boundaries and actor columns", () => {
  const layout = layoutGraph(
    parseDiagram(`usecase
direction LR
actor Customer
actor Gateway <<system>>
actor Auditor <<human>>
systemBoundary "Payment"
  systemBoundary "Authorization"
    A("Authorize")
    B("Validate")
  end
  systemBoundary "Settlement"
    C("Settle")
    D("Retry")
  end
end
Gateway --- C
A --- Customer
Auditor --- B
A ..> B : <<include>>
D ..> C : <<extend>>
A ..> C : <<include>>
D --|> C`),
    metrics,
  );
  const boundary = layout.groups.find(
    (group) => group.group.label === "Payment",
  )!;
  for (const node of layout.nodes.filter(
    (item) => item.node.type === "actor",
  )) {
    if (node.node.actorKind === "system")
      expect(node.x).toBeGreaterThan(boundary.x + boundary.width);
    else expect(node.x + node.width).toBeLessThan(boundary.x);
  }
  for (const edge of layout.edges) {
    expect(edge.points).toHaveLength(2);
    expect(edge.curve).toBeUndefined();
    const target = layout.nodes.find((node) => node.node.id === edge.edge.to)!;
    if (!edge.edge.end || target.node.type !== "usecase") continue;
    const { x, y } = edge.points[1];
    expect(
      ((x - target.x - target.width / 2) / (target.width / 2)) ** 2 +
        ((y - target.y - target.height / 2) / (target.height / 2)) ** 2,
    ).toBeCloseTo(1);
  }
});
