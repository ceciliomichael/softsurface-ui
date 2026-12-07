"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type DonutChartData = ExtendedChartDataMap["donut"];
export type DonutChartProps = ExtendedChartProps<"donut">;
export function DonutChart({
  source,
  data,
  palette,
  title = "Donut Chart",
  ...props
}: DonutChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "donut", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "donut",
              nodes: [],
              edges: [],
              extendedChart: { kind: "donut", data: data!, palette },
            },
          })}
    />
  );
}
