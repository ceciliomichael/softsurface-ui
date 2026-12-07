import type { ElementProps } from "../../utilities/types";
import type {
  DiagramTask,
  DiagramChartData,
  DiagramData,
} from "../diagram/types";

export type ChartViewerProps = Omit<ElementProps<"div">, "children"> & {
  title?: string;
  showSource?: boolean;
};
export type ChartInput<T> =
  | { source: string; data?: never }
  | { data: T; source?: never };
export interface XYChartData extends Omit<DiagramChartData, "series"> {
  series: readonly {
    name: string;
    type: "bar" | "line";
    values: readonly number[];
    color?: string;
  }[];
}
export interface PieSliceData {
  label: string;
  value: number;
  color?: string;
}
export type GanttTask = DiagramTask;
export type TaskColors = NonNullable<DiagramData["taskColors"]>;
export type XYChartProps = ChartViewerProps &
  ChartInput<XYChartData> & { palette?: readonly string[] };
export type PieChartProps = ChartViewerProps &
  ChartInput<readonly PieSliceData[]> & { palette?: readonly string[] };
export type GanttChartProps = ChartViewerProps &
  ChartInput<readonly GanttTask[]> & {
    sectionColors?: TaskColors["sections"];
    statusColors?: TaskColors["statuses"];
  };
