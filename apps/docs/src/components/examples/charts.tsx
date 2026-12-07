"use client";
import { XYChart, PieChart, GanttChart } from "../../../../../packages/ui/src";
import type { ComponentExample } from "./types";
import { chartPresets } from "./ChartPlayground";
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
export const chartSourcePaths = {
  XYChart: "charts/XYChart",
  PieChart: "charts/PieChart",
  GanttChart: "charts/GanttChart",
};
