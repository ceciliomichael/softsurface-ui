"use client";
import { XYChart, PieChart, GanttChart } from "../../../../../packages/ui/src";
import type { CustomizationExamples } from "./customizationTypes";
import {
  extendedChartComponents,
  extendedChartLabels,
  extendedChartPresets,
} from "./extendedChartPresets";
import type { ExtendedChartKind } from "../../../../../packages/ui/src/components/charts/internal/chartModels";
const xy = {
  labels: ["Jan", "Feb", "Mar"],
  series: [
    {
      name: "Revenue",
      type: "bar" as const,
      values: [30, 52, 45],
      color: "#527DAD",
    },
    {
      name: "Target",
      type: "line" as const,
      values: [40, 45, 60],
      color: "#4F947B",
    },
  ],
};
const pie = [
  { label: "Complete", value: 42, color: "#4F947B" },
  { label: "Active", value: 28, color: "#527DAD" },
  { label: "Planned", value: 30, color: "#B48746" },
];
const gantt =
  "gantt\nsection Development\nBuild :active, build, 2026-12-01, 7d, color:#527DAD\nTest :test, after build, 3d\nsection Release\nRelease :milestone, release, after test, 0d";
const sections = { Development: "#4F947B" },
  statuses = { milestone: "#9B79B6" };
export const chartCustomizations: CustomizationExamples = {
  "xy-chart": {
    Preview: () => <XYChart data={xy} showSource={false} />,
    code: "<XYChart data={" + JSON.stringify(xy) + "} showSource={false} />",
    api: [
      ["data.series[].name", "string", "required"],
      ["data.series[].color", "opaque hex color", "palette fallback"],
      ["palette", "readonly string[]", "theme defaults"],
    ],
  },
  "pie-chart": {
    Preview: () => <PieChart data={pie} showSource={false} />,
    code: "<PieChart data={" + JSON.stringify(pie) + "} showSource={false} />",
    api: [
      ["data[].color", "opaque hex color", "palette fallback"],
      ["palette", "readonly string[]", "theme defaults"],
    ],
  },
  "gantt-chart": {
    Preview: () => (
      <GanttChart
        source={gantt}
        sectionColors={sections}
        statusColors={statuses}
      />
    ),
    code:
      "<GanttChart source={" +
      JSON.stringify(gantt) +
      "} sectionColors={" +
      JSON.stringify(sections) +
      "} statusColors={" +
      JSON.stringify(statuses) +
      "} />",
    api: [
      ["data[].color / color:", "opaque hex color", "optional"],
      ["sectionColors", "Record<string,string>", "optional"],
      ["statusColors", "Partial<Record<status,string>>", "optional"],
    ],
    note: "Explicit task colors override section colors, which override status colors.",
  },
};
for (const kind of Object.keys(
  extendedChartComponents,
) as ExtendedChartKind[]) {
  const Chart = extendedChartComponents[kind];
  const symbol = extendedChartLabels[kind].replaceAll(" ", "");
  const id = (kind === "boxplot" ? "box-plot" : kind) + "-chart";
  const palette = ["#527DAD", "#4F947B", "#B48746", "#9580B8"];
  chartCustomizations[id] = {
    Preview: () => (
      <Chart
        source={extendedChartPresets[kind]}
        palette={palette}
        showSource={false}
      />
    ),
    code:
      "<" +
      symbol +
      " source={" +
      JSON.stringify(extendedChartPresets[kind]) +
      "} palette={" +
      JSON.stringify(palette) +
      "} showSource={false} />",
    api: [["palette", "readonly string[]", "theme defaults"]],
    note: "Explicit item or series colors override the palette.",
  };
}
