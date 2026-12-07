import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { createRef } from "react";
import { XYChart, PieChart, GanttChart, Diagram, Markdown } from "../src";
import { parseDiagram } from "../src/components/diagram/parser/parseDiagram";
import {
  chartColor,
  taskColor,
  contrastText,
} from "../src/components/charts/internal/chartColors";
afterEach(cleanup);

it("supports named XY series and explicit colors ahead of palettes", () => {
  const source =
    'xychart\nx-axis [Jan, Feb]\npalette [#123456, #abcdef]\nbar "Actual" [12, 24] color:#f00\nline "Target" [15, 20]';
  const model = parseDiagram(source);
  expect(chartColor(model, 0)).toBe("#f00");
  expect(chartColor(model, 1)).toBe("#abcdef");
  const ref = createRef<HTMLDivElement>();
  const { container } = render(
    <XYChart source={source} palette={["#111", "#222"]} ref={ref} id="chart" />,
  );
  expect(ref.current?.id).toBe("chart");
  expect(
    container
      .querySelector('[data-chart-legend="Actual"] rect')
      ?.getAttribute("fill"),
  ).toBe("#f00");
  expect(
    container
      .querySelector('[data-chart-legend="Target"] path')
      ?.getAttribute("stroke"),
  ).toBe("#222");
  expect(container.querySelector("polyline")?.getAttribute("stroke")).toBe(
    "#222",
  );
});

it("uses matching slice and legend colors from typed pie data", () => {
  const { container } = render(
    <PieChart
      data={[
        { label: "A", value: 1, color: "#abc" },
        { label: "B", value: 2 },
      ]}
      palette={["#111", "#def"]}
    />,
  );
  expect(
    container.querySelector('svg[data-diagram-kind="pie"] path[fill="#abc"]'),
  ).toBeTruthy();
  expect(
    container.querySelector('svg[data-diagram-kind="pie"] rect[fill="#abc"]'),
  ).toBeTruthy();
  expect(
    container.querySelector('svg[data-diagram-kind="pie"] path[fill="#def"]'),
  ).toBeTruthy();
});

it("resolves Gantt task, section and status colors in order", () => {
  const source =
    'gantt\nsectionColor "Work": #123456\nstatusColor done: #fff\nsection Work\nA :done, a, 2026-01-01, 3d, color:#000\nB :done, b, after a, 3d\nsection Other\nC :done, c, after b, 3d';
  const model = parseDiagram(source);
  expect(model.tasks?.map((t) => taskColor(model, t))).toEqual([
    "#000",
    "#123456",
    "#fff",
  ]);
  const { container } = render(
    <GanttChart source={source} sectionColors={{ Work: "#abc" }} />,
  );
  expect(
    (container.querySelector('[data-timeline-task="a"] rect') as SVGRectElement)
      .style.fill,
  ).toBe("#000");
  expect(
    (container.querySelector('[data-timeline-task="b"] rect') as SVGRectElement)
      .style.fill,
  ).toBe("#abc");
  expect(contrastText("#000")).toBe("#fff");
  expect(contrastText("#fff")).toBe("#000");
});

it("rejects unsafe colors and preserves embedded chart syntax", () => {
  expect(() =>
    parseDiagram('pie\n"A": 1 color:url(https://example.com)'),
  ).toThrow();
  expect(() =>
    parseDiagram("xychart\nx-axis [A]\nbar [1] color:#12345678"),
  ).toThrow();
  const { container, rerender } = render(
    <Diagram source={'pie\n"A": 1 color:#123456'} />,
  );
  expect(
    container.querySelector(
      'svg[data-diagram-kind="pie"] path[fill="#123456"]',
    ),
  ).toBeTruthy();
  rerender(<Markdown content={'```diagram\npie\n"A": 1 color:#123456\n```'} />);
  expect(
    container.querySelector(
      'svg[data-diagram-kind="pie"] path[fill="#123456"]',
    ),
  ).toBeTruthy();
});
