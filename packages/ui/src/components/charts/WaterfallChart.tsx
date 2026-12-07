"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type WaterfallChartData = ExtendedChartDataMap["waterfall"];
export type WaterfallChartProps = ExtendedChartProps<"waterfall">;
export function WaterfallChart({
  source,
  data,
  palette,
  title = "Waterfall Chart",
  ...props
}: WaterfallChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "waterfall", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "waterfall",
              nodes: [],
              edges: [],
              extendedChart: { kind: "waterfall", data: data!, palette },
            },
          })}
    />
  );
}
