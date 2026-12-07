"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type AreaChartData = ExtendedChartDataMap["area"];
export type AreaChartProps = ExtendedChartProps<"area">;
export function AreaChart({
  source,
  data,
  palette,
  title = "Area Chart",
  ...props
}: AreaChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "area", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "area",
              nodes: [],
              edges: [],
              extendedChart: { kind: "area", data: data!, palette },
            },
          })}
    />
  );
}
