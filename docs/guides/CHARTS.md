# Chart syntax

Visualize data with native SVG charts. Install only the chart types you need. All chart viewers support zoom, pan, fullscreen and PNG export.

## Choose a chart

| Goal | Components |
| --- | --- |
| Compare or track values | [XY](/docs/components/xy-chart), [Area](/docs/components/area-chart), [Waterfall](/docs/components/waterfall-chart) |
| Show proportions | [Pie](/docs/components/pie-chart), [Donut](/docs/components/donut-chart), [Treemap](/docs/components/treemap-chart) |
| Compare distributions | [Histogram](/docs/components/histogram-chart), [Box plot](/docs/components/box-plot-chart) |
| Explore relationships | [Scatter](/docs/components/scatter-chart), [Bubble](/docs/components/bubble-chart), [Heatmap](/docs/components/heatmap-chart) |
| Compare dimensions or stages | [Radar](/docs/components/radar-chart), [Funnel](/docs/components/funnel-chart), [Gauge](/docs/components/gauge-chart) |
| Plan a schedule | [Gantt](/docs/components/gantt-chart) |

Each component page has an interactive preview and API. The [Chart playground](/playground/chart) includes source presets for all supported chart types.

## Quick start

```bash
npx softsurface-ui add xy-chart
```

```tsx
<XYChart data={{
  labels: ["Jan", "Feb", "Mar"],
  series: [{ name: "Requests", type: "bar", values: [30, 52, 45] }],
}} />
```

Use either text source or structured data. XY, Pie and Gantt have their own text grammars; the other chart types use a native header followed by a JSON object.

## Color and readability

Use the theme-aware palette unless a specific color conveys meaning. Explicit series or item colors override the palette. Gantt also supports section and status colors. Custom colors use opaque hexadecimal values.

See the [complete chart reference](/docs/reference/charts.md) for source syntax, data models, validation and color precedence.
