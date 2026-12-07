"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type HistogramChartData = ExtendedChartDataMap["histogram"];
export type HistogramChartProps = ExtendedChartProps<"histogram">;
export function HistogramChart({
  source,
  data,
  palette,
  title = "Histogram Chart",
  ...props
}: HistogramChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "histogram", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "histogram",
              nodes: [],
              edges: [],
              extendedChart: { kind: "histogram", data: data!, palette },
            },
          })}
    />
  );
}
