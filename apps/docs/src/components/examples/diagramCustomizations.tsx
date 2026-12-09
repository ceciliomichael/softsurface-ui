"use client";
import { Diagram } from "../../../../../packages/ui/src";
import type { CustomizationExamples } from "./customizationTypes";
import { diagramPresets } from "./DiagramPlayground";
const data = {
  direction: "LR",
  nodes: [
    { id: "start", type: "terminal", label: "Start" },
    { id: "check", type: "decision", label: "Valid?" },
    { id: "save", type: "process", label: "Save" },
  ],
  edges: [
    { from: "start", to: "check", end: "arrow" },
    { from: "check", to: "save", label: "Yes", end: "arrow" },
  ],
} as const;
export const diagramCustomizations: CustomizationExamples = {
  diagram: {
    Preview: () => (
      <div className="example-stack" style={{ width: "100%", minWidth: 0 }}>
        <Diagram data={data} title="Structured data" showSource={false} />
        <Diagram source={diagramPresets.usecase} title="Use case" />
        <Diagram source={diagramPresets.dfdContext} title="Data flow context" />
      </div>
    ),
    code:
      "<Diagram data={" +
      JSON.stringify(data) +
      '} title="Structured data" showSource={false} />\n<Diagram source={' +
      JSON.stringify(diagramPresets.usecase).replaceAll("<", "\\u003c") +
      '} title="Use case" />\n<Diagram source={' +
      JSON.stringify(diagramPresets.dfdContext) +
      '} title="Data flow context" />',
    api: [
      ["data", "DiagramData", "structured model"],
      ["showSource", "boolean", "true"],
    ],
    note: "Both input APIs use the same native renderer. Expand to a fitted fullscreen viewer, drag or use arrow keys to explore, and use Fit or Reset to recenter. The fullscreen toolbar includes Copy as image, Save image and a close button at the far right. Both image actions export the entire diagram at up to 2× native resolution (4096px maximum), independent of the camera. Closing restores the independent inline view. Semantic shapes and typography inherit SoftSurfaceUI tokens.",
  },
};
