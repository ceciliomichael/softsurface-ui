"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type GaugeChartData = ExtendedChartDataMap["gauge"];
export type GaugeChartProps = ExtendedChartProps<"gauge">;
export function GaugeChart({
  source,
  data,
  palette,
  title = "Gauge Chart",
  ...props
}: GaugeChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "gauge", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "gauge",
              nodes: [],
              edges: [],
              extendedChart: { kind: "gauge", data: data!, palette },
            },
          })}
    />
  );
}
