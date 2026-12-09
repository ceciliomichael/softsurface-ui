"use client";
import { Diagram, DiagramGallery } from "../../../../../packages/ui/src";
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
        <DiagramGallery>
          <Diagram data={data} title="Structured data" showSource={false} />
          <Diagram source={diagramPresets.usecase} title="Use case" />
          <Diagram
            source={diagramPresets.dfdContext}
            title="Data flow context"
          />
        </DiagramGallery>
      </div>
    ),
    code:
      "<DiagramGallery>\n<Diagram data={" +
      JSON.stringify(data) +
      '} title="Structured data" showSource={false} />\n<Diagram source={' +
      JSON.stringify(diagramPresets.usecase).replaceAll("<", "\\u003c") +
      '} title="Use case" />\n<Diagram source={' +
      JSON.stringify(diagramPresets.dfdContext) +
      '} title="Data flow context" />\n</DiagramGallery>',
    api: [
      ["data", "DiagramData", "structured model"],
      ["showSource", "boolean", "true"],
      [
        "imageFilename",
        "string | ((diagram: DiagramData) => string)",
        "Timestamped PNG",
      ],
    ],
    note: "Both input APIs use the same native renderer. DiagramGallery opts into fullscreen navigation across the three examples. Expand to a fitted viewer, drag or use arrow keys to explore, and use Fit and center to recenter. Save image opens a filename dialog; imageFilename optionally overrides the timestamped suggestion. Copy and save export the selected complete diagram at up to 2× native resolution (4096px maximum), independent of the camera. Closing preserves the inline view.",
  },
};
