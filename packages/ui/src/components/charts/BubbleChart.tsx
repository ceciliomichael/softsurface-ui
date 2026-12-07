"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type BubbleChartData = ExtendedChartDataMap["bubble"];
export type BubbleChartProps = ExtendedChartProps<"bubble">;
export function BubbleChart({
  source,
  data,
  palette,
  title = "Bubble Chart",
  ...props
}: BubbleChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "bubble", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "bubble",
              nodes: [],
              edges: [],
              extendedChart: { kind: "bubble", data: data!, palette },
            },
          })}
    />
  );
}
