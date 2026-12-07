"use client";
import { useMemo } from "react";
import {
  Dropdown,
  ColorPicker,
  Popover,
  XYChart,
  PieChart,
  GanttChart,
} from "../../../../../packages/ui/src";
import { parseDiagram } from "../../../../../packages/ui/src/components/diagram/parser/parseDiagram";
import { sourceLines } from "../../../../../packages/ui/src/components/diagram/parser/validation";
import {
  chartColor,
  taskColor,
} from "../../../../../packages/ui/src/components/charts/internal/chartColors";
import { usePlaygroundDraft } from "../workspace/usePlaygroundDraft";
import {
  extendedChartComponents,
  extendedChartLabels,
  extendedChartPresets,
} from "./extendedChartPresets";
import { paletteColor } from "../../../../../packages/ui/src/components/charts/internal/chartScales";
export const chartPresets = {
  ...extendedChartPresets,
  gantt: `gantt
    title Release plan
    dateFormat YYYY-MM-DD
    section Design
    Specification :done, spec, 2026-12-01, 3d
    section Development
    Build :active, build, after spec, 7d
    Test :test, after build, 3d
    Release :milestone, release, after test, 0d`,
  pie: `pie
    title Project status
    "Complete" : 42
    "Active" : 28
    "Planned" : 30`,
  xy: `xychart-beta
    title Monthly activity
    x-axis [Jan, Feb, Mar, Apr, May]
    y-axis "Requests" 0 --> 100
    bar "Requests" [30, 52, 45, 76, 88]
    line "Target" [25, 45, 60, 75, 90]`,
};
const chartPresetLabels = {
  gantt: "Gantt",
  pie: "Pie chart",
  xy: "XY chart",
  ...extendedChartLabels,
};
const chartComponents = {
  gantt: GanttChart,
  pie: PieChart,
  xy: XYChart,
  ...extendedChartComponents,
};
function pickerColor(value: string | undefined) {
  if (!value) return "#888888";
  const token = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
  if (token && typeof document !== "undefined") {
    value = getComputedStyle(document.documentElement)
      .getPropertyValue(token)
      .trim();
  }
  if (/^#[0-9a-f]{3}$/i.test(value))
    return (
      "#" +
      value
        .slice(1)
        .split("")
        .map((c) => c + c)
        .join("")
    );
  return /^#[0-9a-f]{6}$/i.test(value) ? value : "#888888";
}
function ChartColors({
  source,
  onChange,
}: {
  source: string;
  onChange: (source: string) => void;
}) {
  const controls = useMemo(() => {
    try {
      const model = parseDiagram(source);
      const lines = sourceLines(source).slice(1);
      if (model.extendedChart) {
        const { data, palette } = model.extendedChart;
        const controls: {
          line: number;
          label: string;
          color: string;
          path: (string | number)[];
        }[] = [];
        function visit(
          value: unknown,
          path: (string | number)[],
          inherited?: string,
        ) {
          if (Array.isArray(value)) {
            value.forEach((item, index) =>
              visit(
                item,
                [...path, index],
                inherited ?? paletteColor(palette, index),
              ),
            );
          } else if (value && typeof value === "object") {
            const item = value as {
              name?: string;
              label?: string;
              color?: string;
              series?: unknown;
              children?: unknown;
            };
            if (item.series) {
              visit(item.series, [...path, "series"]);
              return;
            }
            const color = item.color ?? inherited ?? paletteColor(palette, 0);
            controls.push({
              line: controls.length,
              label: item.name ?? item.label ?? "Chart color",
              color,
              path,
            });
            if (item.children)
              visit(item.children, [...path, "children"], color);
          }
        }
        visit(data, ["data"]);
        return controls;
      }
      if (model.kind === "xy") {
        return lines
          .filter((line) => /^(bar|line)\b/.test(line.text))
          .map((line, index) => ({
            line: line.number - 1,
            label: model.chart!.series[index].name,
            color: chartColor(model, index),
          }));
      }
      if (model.kind === "pie") {
        return lines
          .filter((line) => line.text.startsWith('"'))
          .map((line, index) => ({
            line: line.number - 1,
            label: model.chart!.labels[index],
            color: chartColor(model, index),
          }));
      }
      if (model.kind === "gantt") {
        return lines
          .filter(
            (line) =>
              !/^(title |section |dateFormat |sectionColor |statusColor )/.test(
                line.text,
              ),
          )
          .map((line, index) => {
            const task = model.tasks![index];
            return {
              line: line.number - 1,
              label: task.label,
              color:
                taskColor(model, task) ??
                (task.status === "active"
                  ? "var(--ss-accent)"
                  : task.status === "done"
                    ? "var(--ss-green-bg)"
                    : task.status === "crit"
                      ? "var(--ss-red-bg)"
                      : "var(--ss-selected)"),
            };
          });
      }
    } catch {}
    return [];
  }, [source]);
  function update(index: number, color: string, path?: (string | number)[]) {
    if (path) {
      const model = parseDiagram(source);
      const chart = model.extendedChart!;
      const body = JSON.parse(
        JSON.stringify({
          title: model.title,
          data: chart.data,
          palette: chart.palette,
        }),
      );
      let item = body;
      for (const key of path) item = item[key];
      item.color = color;
      onChange(chart.kind + "Chart\n" + JSON.stringify(body, null, 2));
      return;
    }
    const lines = source.split(/\r?\n/);
    const current = lines[index]
      .replace(/(?:,\s*|\s+)color\s*:\s*\S+\s*$/, "")
      .trimEnd();
    const gantt = /^\s*gantt\s*$/m.test(source);
    lines[index] = current + (gantt ? ", " : " ") + "color:" + color;
    onChange(lines.join("\n"));
  }
  return (
    <Popover
      label="Chart colors"
      disabled={!controls.length}
      panelWidth={260}
      triggerProps={{ size: "sm" }}
    >
      <div
        style={{
          display: "grid",
          gap: 8,
          padding: 4,
          maxHeight: 280,
          overflow: "auto",
        }}
      >
        {controls.map((item) => (
          <div
            key={item.line}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>
              {item.label}
            </span>
            <ColorPicker
              label={item.label + " color"}
              value={pickerColor(item.color)}
              onValueChange={(color) =>
                update(
                  item.line,
                  color.toLowerCase(),
                  "path" in item
                    ? (item.path as (string | number)[])
                    : undefined,
                )
              }
              style={{ flexShrink: 0 }}
              size="sm"
            />
          </div>
        ))}
      </div>
    </Popover>
  );
}
export function useChartWorkspace() {
  const draft = usePlaygroundDraft(
    "chart",
    chartPresets,
    "xy" as keyof typeof chartPresets,
    "diagram",
  );
  const Chart = chartComponents[draft.preset];
  return {
    kind: "chart" as const,
    chartId:
      (draft.preset === "boxplot" ? "box-plot" : draft.preset) + "-chart",
    source: draft.source,
    onSourceChange: draft.setSource,
    dirty: draft.dirty,
    onReset: draft.reset,
    toolbar: (
      <>
        <Dropdown
          label="Chart preset"
          value={draft.preset}
          options={Object.entries(chartPresetLabels).map(([value, label]) => ({
            value,
            label,
          }))}
          onValueChange={(value) =>
            draft.setPreset(value as keyof typeof chartPresets)
          }
        />
        <ChartColors source={draft.source} onChange={draft.setSource} />
      </>
    ),
    children: (
      <Chart source={draft.source} title={chartPresetLabels[draft.preset]} />
    ),
  };
}
