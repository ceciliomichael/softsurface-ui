"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type HeatmapChartData = ExtendedChartDataMap["heatmap"];
export type HeatmapChartProps = ExtendedChartProps<"heatmap">;
export function HeatmapChart({
  source,
  data,
  palette,
  title = "Heatmap Chart",
  ...props
}: HeatmapChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "heatmap", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "heatmap",
              nodes: [],
              edges: [],
              extendedChart: { kind: "heatmap", data: data!, palette },
            },
          })}
    />
  );
}
