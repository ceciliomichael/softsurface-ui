"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type RadarChartData = ExtendedChartDataMap["radar"];
export type RadarChartProps = ExtendedChartProps<"radar">;
export function RadarChart({
  source,
  data,
  palette,
  title = "Radar Chart",
  ...props
}: RadarChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "radar", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "radar",
              nodes: [],
              edges: [],
              extendedChart: { kind: "radar", data: data!, palette },
            },
          })}
    />
  );
}
