"use client";
import { Diagram } from "../diagram/Diagram";
import type { XYChartProps } from "./types";
export type { XYChartProps, XYChartData } from "./types";
export function XYChart({
  source,
  data,
  palette,
  title = "XY Chart",
  ...props
}: XYChartProps) {
  return (
    <Diagram
      {...props}
      title={title}
      chartOptions={{ kind: "xy", palette }}
      {...(source !== undefined
        ? { source }
        : { data: { kind: "xy", nodes: [], edges: [], chart: data! } })}
    />
  );
}
