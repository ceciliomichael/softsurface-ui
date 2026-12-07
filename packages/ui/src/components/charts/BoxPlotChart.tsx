"use client";
import { Diagram } from "../diagram/Diagram";
import type { ExtendedChartProps } from "./types";
import type { ExtendedChartDataMap } from "./internal/chartModels";
export type BoxPlotChartData = ExtendedChartDataMap["boxplot"];
export type BoxPlotChartProps = ExtendedChartProps<"boxplot">;
export function BoxPlotChart({
  source,
  data,
  palette,
  title = "Box Plot Chart",
  ...props
}: BoxPlotChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "boxplot", palette }}
      {...(source !== undefined
        ? { source }
        : {
            data: {
              kind: "boxplot",
              nodes: [],
              edges: [],
              extendedChart: { kind: "boxplot", data: data!, palette },
            },
          })}
    />
  );
}
