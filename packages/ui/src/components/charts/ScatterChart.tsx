"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type ScatterChartData = ExtendedChartDataMap["scatter"];
export type ScatterChartProps = ExtendedChartProps<"scatter">;
export function ScatterChart({
  source,
  data,
  palette,
  title = "Scatter Chart",
  ...props
}: ScatterChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "scatter", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "scatter",
              nodes: [],
              edges: [],
              extendedChart: { kind: "scatter", data: data!, palette },
            },
          })}
    />
  );
}
