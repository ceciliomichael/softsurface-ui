import type {
  Bounds,
  DiagramEdgeData,
  DiagramGroupData,
  DiagramNodeData,
  DiagramTextMetrics,
  Point,
  PositionedEdge,
  PositionedGroup,
  PositionedNode,
} from "../types";
import { segmentHits } from "./edgeGeometry";
import { labelSize, overlaps } from "./edgeLabelLayout";
import { relationshipCost, type LayoutLink } from "./layoutOptimization";
import { sizeNode } from "./textMetrics";

// Arrange a complex leaf boundary as a compact two-dimensional graph.
// Score a bounded set of layouts rather than treating dependencies as a flow.
export function layoutUseCaseBoundary(
  group: DiagramGroupData,
  nodes: PositionedNode[],
  edges: readonly DiagramEdgeData[],
  allNodes: readonly DiagramNodeData[],
  metrics: DiagramTextMetrics,
): Block {
  // Canonical seeds and tie breaking make useful layouts independent of
  // declaration order, including actor associations.
  nodes.sort((a, b) => a.node.id.localeCompare(b.node.id));
  const count = nodes.length;
  const indices = new Map(nodes.map((node, index) => [node.node.id, index]));
  const links = edges.flatMap((edge) => {
    const from = indices.get(edge.from);
    const to = indices.get(edge.to);
    return from !== undefined && to !== undefined && from !== to
      ? [
          {
            from,
            to,
            label: edge.label ? labelSize(edge.label, metrics) : undefined,
          },
        ]
      : [];
  });
  const actors = allNodes
    .filter(
      (node) =>
        node.type === "actor" &&
        edges.some(
          (edge) =>
            (edge.from === node.id && indices.has(edge.to)) ||
            (edge.to === node.id && indices.has(edge.from)),
        ),
    )
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((node) => ({ node, ...sizeNode(node, metrics), x: 0, y: 0 }));
  const actorSide = new Map(
    actors.map(({ node }) => [node.id, node.actorKind === "system" ? 1 : -1]),
  );
  const actorIndices = new Map(
    actors.map((actor, index) => [actor.node.id, count + index]),
  );
  const associations: LayoutLink[] = edges.flatMap((edge) => {
    const from = indices.get(edge.from) ?? actorIndices.get(edge.from);
    const to = indices.get(edge.to) ?? actorIndices.get(edge.to);
    return from !== undefined &&
      to !== undefined &&
      (from >= count || to >= count) &&
      from !== to
      ? [
          {
            from,
            to,
            label: edge.label ? labelSize(edge.label, metrics) : undefined,
          },
        ]
      : [];
  });
  const allLinks = [...links, ...associations].sort(
    (a, b) => a.from - b.from || a.to - b.to,
  );
  const preferences = Array.from({ length: count }, () => 0);
  for (const edge of edges) {
    const from = indices.get(edge.from);
    const to = indices.get(edge.to);
    if (from !== undefined) preferences[from] += actorSide.get(edge.to) ?? 0;
    if (to !== undefined) preferences[to] += actorSide.get(edge.from) ?? 0;
  }
  const width = Math.max(...nodes.map((node) => node.width));
  const height = Math.max(...nodes.map((node) => node.height));
  const gapX = Math.max(
    132,
    ...links.map((link) => (link.label?.width ?? 0) + 24),
  );
  const gapY = Math.max(80, metrics.lineHeight * 3 + 20);
  const cellWidth = width + gapX;
  const cellHeight = height + gapY;
  const padding = 34;
  const header = metrics.lineHeight + 12;

  let bestScore = Infinity;
  let bestPositions: Point[] = [];
  let bestWidth = 0;
  let bestHeight = 0;
  const columns = [
    ...new Set([
      1,
      2,
      3,
      Math.max(2, Math.round(Math.sqrt((count * cellHeight) / cellWidth))),
      Math.ceil(Math.sqrt(count)),
    ]),
  ].filter(
    (value) =>
      value <= count && value <= Math.max(3, Math.ceil(Math.sqrt(count))),
  );
  const degree = nodes.map(
    (_, index) =>
      links.filter((link) => link.from === index || link.to === index).length,
  );
  const byDegree = nodes
    .map((_, index) => index)
    .sort((a, b) => degree[b] - degree[a] || a - b);
  for (const cols of columns) {
    const rows = Math.ceil(count / cols);
    const stagger =
      cols > 1 && cols < count && rows > 1 ? Math.min(64, gapX / 2) : 0;
    const contentWidth = cols * cellWidth - gapX + stagger;
    const contentHeight = rows * cellHeight - gapY;
    const boundsWidth = Math.max(
      contentWidth + padding * 2,
      metrics.width(group.label, 600) + padding * 2,
    );
    const boundsHeight = contentHeight + padding * 2 + header;
    const slots = Array.from({ length: count }, (_, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;
      return {
        x:
          (boundsWidth - contentWidth) / 2 +
          width / 2 +
          col * cellWidth +
          (row % 2) * stagger,
        y: padding + header + height / 2 + row * cellHeight,
      };
    });
    function score(order: number[]) {
      const positions: Point[] = [];
      order.forEach((node, slot) => {
        positions[node] = slots[slot];
      });
      const boxes = nodes.map((node, index) => ({
        x: positions[index].x - node.width / 2,
        y: positions[index].y - node.height / 2,
        width: node.width,
        height: node.height,
      }));
      let cost =
        (boundsWidth * boundsHeight) / 4000 +
        Math.abs(boundsWidth / boundsHeight - 1.15) * 40 +
        (cols - 1) * 80;
      for (const [index, point] of positions.entries()) {
        cost += preferences[index] * (boundsWidth / 2 - point.x) * 0.12;
      }
      // Evaluate actor paths before choosing positions, using the same
      // column placement as the final diagram (not just side preferences).
      const candidateNodes = nodes.map((node, index) => ({
        ...node,
        ...boxes[index],
      }));
      const candidateActors = actors.map((actor) => ({ ...actor }));
      const targetPositions = new Map(
        candidateNodes.map((node) => [node.node.id, node] as const),
      );
      for (const side of [-1, 1]) {
        const column = candidateActors.filter(
          (actor) => actorSide.get(actor.node.id) === side,
        );
        const columnWidth = Math.max(0, ...column.map((actor) => actor.width));
        placeActorColumn(
          column,
          side < 0 ? -boundaryGap - columnWidth : boundsWidth + boundaryGap,
          columnWidth,
          boundsHeight,
          targetPositions,
          edges,
        );
      }
      const points = [
        ...positions,
        ...candidateActors.map((actor) => ({
          x: actor.x + actor.width / 2,
          y: actor.y + 32,
        })),
      ];
      const allBoxes = [...boxes, ...candidateActors];
      cost += relationshipCost(points, allBoxes, allLinks);
      // In small boundaries, assess label space as well as the centerlines.
      // Leave the expensive exact ellipse clipping to the final router.
      if (count <= 12) {
        const badges: Bounds[] = [];
        for (const [index, link] of allLinks.entries()) {
          if (!link.label) continue;
          const a = points[link.from],
            b = points[link.to];
          const { width, height } = link.label;
          let best: Bounds | undefined;
          let penalty = Infinity;
          for (const fraction of [0.5, 0.35, 0.65, 0.2, 0.8]) {
            const box = {
              x: a.x + (b.x - a.x) * fraction - width / 2,
              y: a.y + (b.y - a.y) * fraction - height / 2,
              width,
              height,
            };
            const collisions =
              allBoxes.filter((node) => overlaps(box, node, 8)).length +
              badges.filter((badge) => overlaps(box, badge, 8)).length;
            const crossings = allLinks.filter(
              (other, j) =>
                j !== index &&
                segmentHits(points[other.from], points[other.to], box, 4),
            ).length;
            const value =
              collisions * 4000 +
              crossings * 1000 +
              Math.abs(fraction - 0.5) * 20;
            if (value < penalty) {
              penalty = value;
              best = box;
            }
          }
          if (best) {
            badges.push(best);
            cost += penalty;
          }
        }
      }
      return { cost, positions };
    }
    const natural = nodes.map((_, index) => index);
    // For large boundaries keep the search bounded; all candidates remain deterministic.
    const budget = Math.max(
      1,
      Math.min(
        count <= 12 ? 240 : count <= 30 ? 80 : 16,
        Math.floor(
          160000 / Math.max(1, allLinks.length * (count + allLinks.length)),
        ),
      ),
    );
    const byActor = [...natural].sort(
      (a, b) =>
        preferences[a] - preferences[b] || degree[b] - degree[a] || a - b,
    );
    for (const seed of [natural, byDegree, byActor]) {
      const order = [...seed];
      let current = score(order);
      let checked = 0;
      let improved = true;
      while (improved && checked < budget) {
        improved = false;
        for (let i = 0; i < count - 1 && checked < budget; i++) {
          for (let j = i + 1; j < count && checked < budget; j++) {
            [order[i], order[j]] = [order[j], order[i]];
            const next = score(order);
            checked++;
            if (next.cost < current.cost - 0.01) {
              current = next;
              improved = true;
            } else {
              [order[i], order[j]] = [order[j], order[i]];
            }
          }
        }
      }
      if (current.cost < bestScore) {
        bestScore = current.cost;
        bestPositions = current.positions;
        bestWidth = boundsWidth;
        bestHeight = boundsHeight;
      }
    }
  }
  nodes.forEach((node, index) => {
    node.x = bestPositions[index].x - node.width / 2;
    node.y = bestPositions[index].y - node.height / 2;
  });
  return {
    id: group.id,
    width: bestWidth,
    height: bestHeight,
    nodes,
    groups: [{ group, x: 0, y: 0, width: bestWidth, height: bestHeight }],
  };
}

interface Block {
  id: string;
  width: number;
  height: number;
  nodes: PositionedNode[];
  groups: PositionedGroup[];
}

const actorGap = 48;
const boundaryGap = 112;

// Keep actors independent of edge direction. Place each column near the
// use cases it serves, then separate overlapping actor bounds.
export function layoutUseCaseColumns(
  blocks: Block[],
  actors: PositionedNode[],
  edges: readonly DiagramEdgeData[],
): Block {
  const human = actors.filter((actor) => actor.node.actorKind !== "system");
  const system = actors.filter((actor) => actor.node.actorKind === "system");
  const leftWidth = Math.max(0, ...human.map((actor) => actor.width));
  const rightWidth = Math.max(0, ...system.map((actor) => actor.width));
  const centerWidth = Math.max(1, ...blocks.map((block) => block.width));
  const centerX = leftWidth + (human.length ? boundaryGap : 0);
  let y = 0;
  for (const block of blocks) {
    const x = centerX + (centerWidth - block.width) / 2;
    for (const item of [...block.nodes, ...block.groups]) {
      item.x += x;
      item.y += y;
    }

    y += block.height + actorGap;
  }
  const contentHeight = Math.max(1, y - actorGap);
  const nodes = blocks.flatMap((block) => block.nodes);
  const groups = blocks.flatMap((block) => block.groups);
  const positions = new Map<string, PositionedNode | PositionedGroup>([
    ...nodes.map((node) => [node.node.id, node] as const),
    ...groups.map((group) => [group.group.id, group] as const),
  ]);
  function placeColumn(column: PositionedNode[], x: number, width: number) {
    placeActorColumn(column, x, width, contentHeight, positions, edges);
  }
  const rightX = centerX + centerWidth + (system.length ? boundaryGap : 0);
  placeColumn(human, 0, leftWidth);
  placeColumn(system, rightX, rightWidth);
  nodes.push(...actors);
  const minY = Math.min(0, ...nodes.map((node) => node.y));
  const height =
    Math.max(contentHeight, ...nodes.map((node) => node.y + node.height)) -
    minY;
  if (minY < 0) for (const item of [...nodes, ...groups]) item.y -= minY;
  return { id: "$root", nodes, groups, width: rightX + rightWidth, height };
}

function placeActorColumn(
  column: PositionedNode[],
  x: number,
  width: number,
  contentHeight: number,
  positions: ReadonlyMap<string, Bounds>,
  edges: readonly DiagramEdgeData[],
) {
  const desired = column.map((actor) => {
    const connected = edges.flatMap((edge) => {
      const id =
        edge.from === actor.node.id
          ? edge.to
          : edge.to === actor.node.id
            ? edge.from
            : undefined;
      const target = id ? positions.get(id) : undefined;
      return target ? [target.y + target.height / 2] : [];
    });
    const center = connected.length
      ? connected.reduce((sum, value) => sum + value, 0) / connected.length
      : contentHeight / 2;
    return { actor, y: center - 32 };
  });
  desired.sort(
    (a, b) => a.y - b.y || a.actor.node.id.localeCompare(b.actor.node.id),
  );
  let bottom = -actorGap;
  for (const { actor, y: preferred } of desired) {
    actor.x = x + (width - actor.width) / 2;
    actor.y = Math.max(preferred, bottom + actorGap);
    bottom = actor.y + actor.height;
  }
}

// Titles occupy real space in the boundary header, not a connector mask.
// Prefer the centered position, then search the available header width.
export function placeUseCaseHeadings(
  groups: PositionedGroup[],
  edges: readonly PositionedEdge[],
  metrics: DiagramTextMetrics,
): Bounds[] {
  return groups.map((group) => {
    const width = metrics.width(group.group.label, 600) + 16;
    const height = metrics.lineHeight + 10;
    const center = group.width / 2;
    const limit = Math.max(0, (group.width - width) / 2 - 8);
    let best = center;
    let bestScore = Infinity;
    const candidates = [center];
    for (let offset = 8; offset < limit; offset += 8) {
      candidates.push(center - offset, center + offset);
    }
    candidates.push(center - limit, center + limit);
    for (const x of candidates) {
      const box = { x: group.x + x - width / 2, y: group.y + 5, width, height };
      const crossings = edges.filter((edge) =>
        segmentHits(edge.points[0], edge.points.at(-1)!, box, 4),
      ).length;
      const score = crossings * 10000 + Math.abs(x - center);
      if (score < bestScore) {
        best = x;
        bestScore = score;
      }
      if (!crossings && x === center) break;
    }
    group.labelX = best;
    return { x: group.x + best - width / 2, y: group.y + 5, width, height };
  });
}
