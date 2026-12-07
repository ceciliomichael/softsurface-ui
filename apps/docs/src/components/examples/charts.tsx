"use client";
import { XYChart, PieChart, GanttChart } from "../../../../../packages/ui/src";
import type { ComponentExample } from "./types";
import { chartPresets } from "./ChartPlayground";
import {
  extendedChartComponents,
  extendedChartLabels,
  extendedChartPresets,
} from "./extendedChartPresets";
import type { ExtendedChartKind } from "../../../../../packages/ui/src/components/charts/internal/chartModels";
const viewerApi = [
  ["source", "string", "source or data required"],
  ["data", "chart-specific structured data", "source or data required"],
  ["title", "string", "chart name"],
  ["showSource", "boolean", "true"],
];
export const chartExamples: ComponentExample[] = [
  {
    id: "xy-chart",
    name: "XY Chart",
    group: "Charts",
    description:
      "Native bar, line and combined charts with named series and customizable colors.",
    code: "<XYChart source={" + JSON.stringify(chartPresets.xy) + "} />",
    Preview: () => <XYChart source={chartPresets.xy} />,
    api: [...viewerApi, ["palette", "readonly string[]", "theme defaults"]],
  },
  {
    id: "pie-chart",
    name: "Pie Chart",
    group: "Charts",
    description:
      "Proportional slices with matching legends and individually configurable colors.",
    code: "<PieChart source={" + JSON.stringify(chartPresets.pie) + "} />",
    Preview: () => <PieChart source={chartPresets.pie} />,
    api: [...viewerApi, ["palette", "readonly string[]", "theme defaults"]],
  },
  {
    id: "gantt-chart",
    name: "Gantt Chart",
    group: "Charts",
    description:
      "Date-aligned schedules, dependencies and milestones with task, section and status colors.",
    code: "<GanttChart source={" + JSON.stringify(chartPresets.gantt) + "} />",
    Preview: () => <GanttChart source={chartPresets.gantt} />,
    api: [
      ...viewerApi,
      ["sectionColors", "Record<string, string>", "optional"],
      ["statusColors", "Partial<Record<status, string>>", "optional"],
    ],
  },
];
for (const kind of Object.keys(
  extendedChartComponents,
) as ExtendedChartKind[]) {
  const Chart = extendedChartComponents[kind];
  const name = extendedChartLabels[kind];
  const symbol = name.replaceAll(" ", "");
  chartExamples.push({
    id: (kind === "boxplot" ? "box-plot" : kind) + "-chart",
    name,
    group: "Charts",
    description:
      "Native SVG " +
      name.toLowerCase() +
      " with editable source, typed data and customizable colors.",
    code:
      "<" +
      symbol +
      " source={" +
      JSON.stringify(extendedChartPresets[kind]) +
      "} />",
    Preview: () => <Chart source={extendedChartPresets[kind]} />,
    api: [...viewerApi, ["palette", "readonly string[]", "theme defaults"]],
  });
}
export const chartSourcePaths = {
  XYChart: "charts/XYChart",
  PieChart: "charts/PieChart",
  GanttChart: "charts/GanttChart",
  ...Object.fromEntries(
    Object.values(extendedChartLabels).map((name) => [
      name.replaceAll(" ", ""),
      "charts/" + name.replaceAll(" ", ""),
    ]),
  ),
};
