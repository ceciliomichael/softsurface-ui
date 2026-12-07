"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type TreemapChartData = ExtendedChartDataMap["treemap"];
export type TreemapChartProps = ExtendedChartProps<"treemap">;
export function TreemapChart({
  source,
  data,
  palette,
  title = "Treemap Chart",
  ...props
}: TreemapChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "treemap", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "treemap",
              nodes: [],
              edges: [],
              extendedChart: { kind: "treemap", data: data!, palette },
            },
          })}
    />
  );
}
