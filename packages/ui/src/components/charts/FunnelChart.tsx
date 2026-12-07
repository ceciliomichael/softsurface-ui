"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type FunnelChartData = ExtendedChartDataMap["funnel"];
export type FunnelChartProps = ExtendedChartProps<"funnel">;
export function FunnelChart({
  source,
  data,
  palette,
  title = "Funnel Chart",
  ...props
}: FunnelChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "funnel", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "funnel",
              nodes: [],
              edges: [],
              extendedChart: { kind: "funnel", data: data!, palette },
            },
          })}
    />
  );
}
