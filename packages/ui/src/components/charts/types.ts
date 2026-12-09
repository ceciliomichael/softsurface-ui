import type { ElementProps } from "../../utilities/types";
import type { DiagramImageFilename } from "../diagram/DiagramSaveDialog";
import type {
  ExtendedChartDataMap,
  ExtendedChartKind,
} from "./internal/chartModels";

export type {
  ChartItem,
  ChartSeries,
  PointSeries,
  TreeItem,
} from "./internal/chartModels";

import type {
  DiagramChartData,
  DiagramData,
  DiagramTask,
} from "../diagram/types";

export type ChartViewerProps = Omit<ElementProps<"div">, "children"> & {
  title?: string;
  showSource?: boolean;
  imageFilename?: DiagramImageFilename;
};
export type ChartInput<T> =
  | { source: string; data?: never }
  | { data: T; source?: never };
export type ExtendedChartProps<K extends ExtendedChartKind> = ChartViewerProps &
  ChartInput<ExtendedChartDataMap[K]> & { palette?: readonly string[] };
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
