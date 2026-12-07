"use client";
import { Diagram } from "../diagram/Diagram";
import type { PieChartProps } from "./types";
export type { PieChartProps, PieSliceData } from "./types";
export function PieChart({
  source,
  data,
  palette,
  title = "Pie Chart",
  ...props
}: PieChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "pie", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "pie",
              nodes: [],
              edges: [],
              chart: {
                labels: data!.map((slice) => slice.label),
                series: [
                  {
                    name: "Values",
                    type: "pie",
                    values: data!.map((slice) => slice.value),
                    colors: data!.map((slice) => slice.color),
                  },
                ],
              },
            },
          })}
    />
  );
}
