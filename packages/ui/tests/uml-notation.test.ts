import { describe, expect, it } from "vitest";
import { parseDiagram } from "../src/components/diagram/parser/parseDiagram";
import { layoutGraph } from "../src/components/diagram/layout/graphLayout";
import { layoutSequence } from "../src/components/diagram/layout/sequenceLayout";
import {
  createTextMetrics,
  nodeTextLines,
} from "../src/components/diagram/layout/textMetrics";
import {
  labelSize,
  adjacentLabelBoxes,
  relationshipLabelGap,
  placeEdgeLabel,
} from "../src/components/diagram/layout/edgeLabelLayout";
import { segmentHits } from "../src/components/diagram/layout/edgeGeometry";
import {
  relationshipText,
  usesPlainRelationshipLabels,
} from "../src/components/diagram/utilities/umlNotation";

const metrics = createTextMetrics(undefined, undefined, false);

describe("notation defaults", () => {
  it("renders guillemets without changing the authored model or dependency directions", () => {
    const data = parseDiagram(`usecase
systemBoundary "System"
A("Base")
B("Additional behavior")
C("Required behavior")
end
B ..> A : <<extend>>
A ..> C : «include»`);
    expect(data.edges).toMatchObject([
      { from: "B", to: "A", label: "<<extend>>", dashed: true, end: "open" },
      { from: "A", to: "C", label: "«include»", dashed: true, end: "open" },
    ]);
    expect(relationshipText(data.edges[0].label!, true)).toBe("«extend»");
    expect(relationshipText("List<T>", true)).toBe("List<T>");
    const result = layoutGraph(data, metrics);
    for (const edge of result.edges) {
      expect(edge.label).toBeDefined();
      for (const other of result.edges)
        expect(
          segmentHits(other.points[0], other.points[1], edge.label!, 1),
        ).toBe(false);
    }
  });
  it("uses plain labels for the six UML families and badges for ER and flowcharts", () => {
    for (const kind of [
      "usecase",
      "class",
      "state",
      "activity",
      "deployment",
      "sequence",
    ] as const)
      expect(usesPlainRelationshipLabels(kind)).toBe(true);
    for (const kind of [
      "er",
      "flowchart",
      "mindmap",
      "gantt",
      "pie",
      "xy",
    ] as const)
      expect(usesPlainRelationshipLabels(kind)).toBe(false);
    expect(usesPlainRelationshipLabels()).toBe(false);
    expect(relationshipText("<<include>>", false)).toBe("<<include>>");
  });
  it("aligns upright text with horizontal, vertical and diagonal lines in either direction", () => {
    const size = labelSize("<<include>>", metrics, true);
    for (const b of [
      { x: 120, y: 0 },
      { x: 0, y: 120 },
      { x: 120, y: 120 },
      { x: -120, y: 120 },
    ]) {
      const a = { x: 0, y: 0 };
      const boxes = adjacentLabelBoxes(a, b, 0.5, size);
      expect(boxes).toHaveLength(2);
      for (const box of boxes) {
        expect(Math.abs(box.angle ?? 0)).toBeLessThanOrEqual(90);
        const radians = ((box.angle ?? 0) * Math.PI) / 180;
        expect(
          Math.abs(Math.sin(radians) * b.x - Math.cos(radians) * b.y),
        ).toBeLessThan(0.001);
      }
      for (const box of boxes) {
        expect(segmentHits(a, b, box, 1)).toBe(false);
        const distance = Math.abs(
          (b.x * (box.y + box.height / 2) - b.y * (box.x + box.width / 2)) /
            Math.hypot(b.x, b.y),
        );
        expect(distance - box.height / 2).toBeCloseTo(2);
      }
      expect(adjacentLabelBoxes(b, a, 0.5, size)).toEqual(boxes);
    }
    expect(
      adjacentLabelBoxes({ x: 0, y: 0 }, { x: 120, y: 0 }, 0.5, size)[0].y +
        size.height,
    ).toBeLessThan(0);
  });
  it("keeps relationship text close while moving away from blocked corridors", () => {
    const edge = {
      edge: { from: "A", to: "B", label: "inherits" },
      points: [
        { x: 0, y: 0 },
        { x: 160, y: 0 },
      ],
    };
    const label = placeEdgeLabel(edge, [], [], [], metrics, true, true)!;
    expect(label.y + label.height).toBeCloseTo(-relationshipLabelGap);
    expect(label.height).toBe(metrics.fontSize + 2);
    const obstacle = { x: -10, y: -35, width: 180, height: 34 };
    const moved = placeEdgeLabel(
      edge,
      [obstacle],
      [],
      [],
      metrics,
      true,
      true,
    )!;
    expect(moved.y).toBeGreaterThanOrEqual(relationshipLabelGap);
    expect(segmentHits(edge.points[0], edge.points[1], moved, 1)).toBe(false);
  });
  it("keeps class marker meanings, plain stereotypes and multiplicity values", () => {
    const data = parseDiagram(`classDiagram
class Repository {
<<interface>>
+save()
}
class User
class Order
Repository <|.. User : implements
User "1" *-- "0..*" Order : places
Order o-- Repository
User ..> Repository`);
    expect(
      data.edges.map((edge) => [edge.start, edge.end, edge.dashed]),
    ).toEqual([
      ["triangle", undefined, true],
      ["filled-diamond", undefined, false],
      ["diamond", undefined, false],
      [undefined, "open", true],
    ]);
    expect(nodeTextLines(data.nodes[0], metrics).stereotype).toEqual([
      "«interface»",
    ]);
    expect(data.edges[1].startLabel).toBe("1");
    expect(data.edges[1].endLabel).toBe("0..*");
  });
  it("uses open UML control-flow, transition and directed deployment heads", () => {
    for (const source of [
      "activityDiagram\nstart\n:Process;\nstop",
      "stateDiagram-v2\n[*] --> Draft\nDraft --> Review : Submit\nReview --> [*]",
      "deploymentDiagram\ndevice Client\ndevice Server\nClient --> Server : HTTPS",
    ])
      expect(
        parseDiagram(source).edges.every((edge) => edge.end === "open"),
      ).toBe(true);
  });
  it("distinguishes synchronous, asynchronous and reply messages without reordering them", () => {
    const data = parseDiagram(`sequenceDiagram
actor User
participant API
User->>API: call()
User->API: signal
API-->>User: result
API-->User: notification
API->>API: A long self message that should not overlap its lifeline`);
    expect(data.edges.map((edge) => [edge.end, edge.dashed])).toEqual([
      ["arrow", false],
      ["open", false],
      ["open", true],
      ["open", true],
      ["arrow", false],
    ]);
    const result = layoutSequence(data, metrics);
    expect(result.edges.map((edge) => edge.edge.label)).toEqual(
      data.edges.map((edge) => edge.label),
    );
    expect(new Set(result.nodes.map((node) => node.y + node.height)).size).toBe(
      1,
    );
    const self = result.edges.at(-1)!;
    expect(self.label!.x).toBeGreaterThan(self.points[0].x);
    expect(self.points).toHaveLength(4);
    for (const edge of result.edges)
      expect(edge.points[0].y - edge.label!.y - edge.label!.height).toBeCloseTo(
        relationshipLabelGap,
      );
  });
});
