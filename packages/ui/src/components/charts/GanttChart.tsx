"use client";
import { Diagram } from "../diagram/Diagram";
import type { GanttChartProps } from "./types";
export type { GanttChartProps, GanttTask, TaskColors } from "./types";
export function GanttChart({
  source,
  data,
  sectionColors,
  statusColors,
  title = "Gantt Chart",
  ...props
}: GanttChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{
        kind: "gantt",
        taskColors: { sections: sectionColors, statuses: statusColors },
      }}
      {...(source !== undefined
        ? { source }
        : { data: { kind: "gantt", nodes: [], edges: [], tasks: data! } })}
    />
  );
}
