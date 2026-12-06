import type {
  DiagramGroupData,
  DiagramTextMetrics,
  PositionedNode,
  PositionedGroup,
} from "../types";
import { groupHeaderHeight, groupTextLines } from "./textMetrics";

/** Preserve the shared graph's global activity ranks inside vertical swimlanes. */
export function layoutActivityLanes(
  nodes: PositionedNode[],
  groups: readonly DiagramGroupData[],
  contentHeight: number,
  metrics: DiagramTextMetrics,
) {
  const rows = new Map<number, PositionedNode[]>();
  for (const node of nodes) {
    const y = Math.round((node.y + node.height / 2) * 1000) / 1000;
    const row = rows.get(y) ?? [];
    row.push(node);
    rows.set(y, row);
  }
  const padding = 24;
  const gap = 56;
  const lanes = groups.map((group) => {
    const laneRows = [...rows.values()].map((row) =>
      row
        .filter((node) => (node.node.group ?? groups[0].id) === group.id)
        .sort((a, b) => a.x - b.x),
    );
    const rowWidth = (row: PositionedNode[]) =>
      row.reduce((sum, node) => sum + node.width, 0) +
      Math.max(0, row.length - 1) * gap;
    const width = Math.max(
      180,
      ...groupTextLines(group, metrics).map(
        (line) => metrics.width(line, 600) + padding * 2,
      ),
      ...laneRows.map((row) => rowWidth(row) + padding * 2),
    );
    return { group, laneRows, rowWidth, width };
  });
  const header = Math.max(
    ...groups.map((group) => groupHeaderHeight(group, metrics)),
  );
  const height = contentHeight + header + padding * 2;
  const positioned: PositionedGroup[] = [];
  let x = 0;
  for (const lane of lanes) {
    positioned.push({
      group: { ...lane.group, kind: "partition" },
      x,
      y: 0,
      width: lane.width,
      height,
      headerHeight: header,
    });
    for (const row of lane.laneRows) {
      let nextX = x + (lane.width - lane.rowWidth(row)) / 2;
      for (const node of row) {
        node.x = nextX;
        node.y += header + padding;
        nextX += node.width + gap;
      }
    }
    x += lane.width;
  }
  return { id: "$root", nodes, groups: positioned, width: x, height };
}
