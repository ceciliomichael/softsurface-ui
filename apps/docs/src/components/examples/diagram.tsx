"use client";
import type { ComponentType } from "react";
import {
  Diagram,
  DiagramNode,
  ProcessNode,
  DecisionNode,
  TerminalNode,
  DatabaseNode,
  UseCaseNode,
  ActorNode,
  ClassNode,
  EntityNode,
  StateNode,
  ForkNode,
  JoinNode,
  createTextMetrics,
  type DiagramNodeData,
  type DiagramNodeProps,
} from "../../../../../packages/ui/src";
import type { ComponentExample } from "./types";
import { DiagramPlayground, diagramPresets } from "./DiagramPlayground";

const diagramCode = (source: string) =>
  "<Diagram source={" +
  JSON.stringify(source).replaceAll("<", "\\u003c") +
  "} />";
const example = (
  id: string,
  name: string,
  description: string,
  code: string,
  Preview: ComponentExample["Preview"],
  api: string[][],
): ComponentExample => ({
  id,
  name,
  group: "Diagram",
  description,
  code,
  Preview,
  api,
});
const metrics = createTextMetrics(undefined, undefined, false);
const specs: {
  id: string;
  symbol: string;
  name: string;
  type: DiagramNodeData["type"];
  Component: ComponentType<DiagramNodeProps>;
  label: string;
  width: number;
  height: number;
  attributes?: string[];
  methods?: string[];
  stereotype?: string;
}[] = [
  {
    id: "diagram-node",
    symbol: "DiagramNode",
    name: "Diagram Node",
    type: "process",
    Component: DiagramNode,
    label: "Shared node",
    width: 148,
    height: 48,
  },
  {
    id: "process-node",
    symbol: "ProcessNode",
    name: "Process Node",
    type: "process",
    Component: ProcessNode,
    label: "Save changes",
    width: 144,
    height: 48,
  },
  {
    id: "decision-node",
    symbol: "DecisionNode",
    name: "Decision Node",
    type: "decision",
    Component: DecisionNode,
    label: "Is valid?",
    width: 160,
    height: 86,
  },
  {
    id: "terminal-node",
    symbol: "TerminalNode",
    name: "Terminal Node",
    type: "terminal",
    Component: TerminalNode,
    label: "Start process",
    width: 148,
    height: 46,
  },
  {
    id: "database-node",
    symbol: "DatabaseNode",
    name: "Database Node",
    type: "database",
    Component: DatabaseNode,
    label: "PostgreSQL",
    width: 140,
    height: 76,
  },
  {
    id: "use-case-node",
    symbol: "UseCaseNode",
    name: "Use Case Node",
    type: "usecase",
    Component: UseCaseNode,
    label: "Place order",
    width: 160,
    height: 56,
  },
  {
    id: "actor-node",
    symbol: "ActorNode",
    name: "Actor Node",
    type: "actor",
    Component: ActorNode,
    label: "Customer",
    width: 100,
    height: 86,
  },
  {
    id: "class-node",
    symbol: "ClassNode",
    name: "Class Node",
    type: "class",
    Component: ClassNode,
    label: "User",
    attributes: ["# id: UUID", "+ email: string"],
    methods: ["+ getId(): UUID"],
    width: 200,
    height: 132,
  },
  {
    id: "entity-node",
    symbol: "EntityNode",
    name: "Entity Node",
    type: "entity",
    Component: EntityNode,
    label: "ORDER",
    attributes: ["UUID id PK", "UUID customer_id FK"],
    width: 200,
    height: 90,
  },
  {
    id: "state-node",
    symbol: "StateNode",
    name: "State Node",
    type: "state",
    Component: StateNode,
    label: "Processing",
    width: 140,
    height: 48,
  },
  {
    id: "fork-node",
    symbol: "ForkNode",
    name: "Fork Node",
    type: "fork",
    Component: ForkNode,
    label: "",
    width: 88,
    height: 10,
  },
  {
    id: "join-node",
    symbol: "JoinNode",
    name: "Join Node",
    type: "join",
    Component: JoinNode,
    label: "",
    width: 88,
    height: 10,
  },
];
const nodeExamples = specs.map((spec) => {
  const node = {
    x: 16,
    y: 16,
    width: spec.width,
    height: spec.height,
    node: {
      id: spec.id,
      type: spec.type,
      label: spec.label,
      attributes: spec.attributes,
      methods: spec.methods,
      stereotype: spec.stereotype,
    },
  };
  const dimensions = "0 0 " + (spec.width + 32) + " " + (spec.height + 32);
  const code =
    '<svg viewBox="' +
    dimensions +
    '" width={' +
    (spec.width + 32) +
    '} role="img" aria-label="' +
    spec.name +
    '">\n  <' +
    spec.symbol +
    " node={" +
    JSON.stringify(node) +
    "} metrics={createTextMetrics(undefined, undefined, false)} />\n</svg>";
  const Component = spec.Component;
  return example(
    spec.id,
    spec.name,
    "Reusable native SVG node using the shared surface, shape and typography system.",
    code,
    () => (
      <svg
        viewBox={dimensions}
        width={spec.width + 32}
        role="img"
        aria-label={spec.name}
        style={{ maxWidth: "100%", fontFamily: "var(--ss-font)" }}
      >
        <Component node={node} metrics={metrics} />
      </svg>
    ),
    [
      ["node", "PositionedNode", "required"],
      ["metrics", "DiagramTextMetrics", "required"],
    ],
  );
});
export const diagramExamples: ComponentExample[] = [
  example(
    "diagram",
    "Diagram",
    "Native SoftSurface diagram engine with automatic layout, free panning, cursor-centered Ctrl+scroll zoom, fullscreen expansion, independent viewer states, Copy as image and Save image (PNG). Drag, use Space+drag, touch or arrow keys to navigate. No external rendering library.",
    diagramCode(diagramPresets.flowchart),
    () => (
      <div style={{ width: "100%", minWidth: 0 }}>
        <Diagram source={diagramPresets.flowchart} />
      </div>
    ),
    [
      ["source", "string", "source or data required"],
      ["data", "DiagramData", "source or data required"],
      ["title", "string", "Diagram"],
      ["showSource", "boolean", "true"],
    ],
  ),
  example(
    "diagram-playground",
    "Diagram Playground",
    "Edit any of the supported diagram families, including complex flowcharts, class, state and use-case diagrams.",
    diagramCode(diagramPresets.complex),
    DiagramPlayground,
    [],
  ),
  ...nodeExamples,
];
export const diagramSourcePaths: Record<string, string> = {
  Diagram: "diagram/Diagram",
  DiagramPreview: "diagram/Diagram",
  DiagramSource: "diagram/Diagram",
  DiagramCanvas: "diagram/DiagramCanvas",
  DiagramToolbar: "diagram/DiagramToolbar",
  DiagramNode: "diagram/nodes/DiagramNode",
  DiagramText: "diagram/nodes/DiagramNode",
  ProcessNode: "diagram/nodes/FlowchartNodes",
  DecisionNode: "diagram/nodes/FlowchartNodes",
  TerminalNode: "diagram/nodes/FlowchartNodes",
  DatabaseNode: "diagram/nodes/FlowchartNodes",
  UseCaseNode: "diagram/nodes/UMLNodes",
  ActorNode: "diagram/nodes/UMLNodes",
  ClassNode: "diagram/nodes/UMLNodes",
  EntityNode: "diagram/nodes/UMLNodes",
  StateNode: "diagram/nodes/UMLNodes",
  ForkNode: "diagram/nodes/UMLNodes",
  JoinNode: "diagram/nodes/UMLNodes",
  DiagramGroup: "diagram/nodes/DiagramGroup",
  DiagramEdge: "diagram/edges/DiagramEdge",
  DiagramEdgeLabel: "diagram/edges/DiagramEdgeLabel",
};
