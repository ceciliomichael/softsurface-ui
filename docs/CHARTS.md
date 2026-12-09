# Charts

Charts are separate from diagrams in the component catalog and playground. All 15 chart components use the same native React/SVG viewer, including source display, cursor-centered Ctrl+scroll zoom, unrestricted mouse/touch/keyboard/wheel panning in a fixed camera viewport, fullscreen expansion, PNG copy and PNG download at 2× natural resolution (4096px maximum on the longest side). Both export actions capture the full chart independently of zoom and pan. Panning never enlarges the viewport or its scrollable area. Fit and center restores the fitted scale and centered position in both inline and expanded viewers. Expansion starts centered and fitted, has a single stationary toolbar with the close button at the far right and no visible title, and preserves the independent inline view on close. No chart engine dependency is required.

Install the desired component:

```bash
npx softsurface-ui@latest add xy-chart pie-chart gantt-chart
```

Import from the installed components/ui/components/charts folder. All components accept either source (string) or structured data, title, showSource, imageFilename (string or callback receiving validated DiagramData) and native div attributes/ref. Save image opens a filename dialog with a timestamped placeholder. Wrap diagrams and charts in DiagramGallery for opt-in fullscreen navigation; see DIAGRAM.md.

## XY charts

```text
xychart
    title Revenue
    x-axis [Jan, Feb, Mar]
    y-axis "Revenue" 0 --> 100
    palette [#527DAD, #4F947B]
    bar "Actual" [30, 52, 45] color:#527DAD
    line "Target" [40, 45, 60] color:#4F947B
```

```tsx
<XYChart data={{
  labels: ["Jan", "Feb"],
  series: [
    { name: "Actual", type: "bar", values: [30, 52], color: "#527DAD" },
    { name: "Target", type: "line", values: [40, 45] },
  ],
}} palette={["#527DAD", "#4F947B"]} />
```

## Pie charts

```text
pie
    title Project status
    "Complete": 42 color:#4F947B
    "Active": 28 color:#527DAD
    "Planned": 30 color:#B48746
```

```tsx
<PieChart data={[
  { label: "Complete", value: 42, color: "#4F947B" },
  { label: "Active", value: 28 },
]} palette={["#4F947B", "#527DAD"]} />
```

For XY and pie, explicit series/slice colors win over the palette. The palette prop overrides a source palette. Unspecified colors use the repeating theme palette. Legend marks and plotted data share the same resolved colors.

## Gantt charts

```text
gantt
    title Release plan
    sectionColor "Development": #4F947B
    statusColor milestone: #B48746
    section Development
    Build :active, build, 2026-12-01, 7d, color:#527DAD
    Test :test, after build, 3d
    section Release
    Ship :milestone, ship, after test, 0d
```

```tsx
<GanttChart source={source}
  sectionColors={{ Development: "#4F947B" }}
  statusColors={{ active: "#527DAD", milestone: "#B48746" }} />
```

Structured Gantt data is an array of tasks with id, label, start and end (UTC millisecond timestamps), and optional section, status, after (predecessor ID) and color. Explicit task color wins over section color, then status color, then the default theme. Status keys are default, done, active, crit and milestone. React color maps override matching source map entries. Duration text on custom-colored bars uses contrasting black or white.

## Additional chart types

Install each component independently:

```bash
npx softsurface-ui@latest add area-chart donut-chart scatter-chart radar-chart histogram-chart heatmap-chart box-plot-chart funnel-chart waterfall-chart treemap-chart bubble-chart gauge-chart
```

Each new chart accepts a header followed by a JSON object containing `data`, an optional `title` and an optional `palette`. This is native SoftSurfaceUI syntax, not Mermaid syntax. The identical data shape is accepted by the corresponding React component's `data` prop. For example:

```text
areaChart
{"title":"Revenue","data":{"labels":["Jan","Feb","Mar"],"series":[{"name":"Actual","values":[30,52,45],"color":"#527DAD"}]}}
```

```tsx
<AreaChart data={{labels:["Jan","Feb","Mar"],series:[{name:"Actual",values:[30,52,45]}]}} palette={["#527DAD"]} />
```

| Component | Source header | Data shape and semantics |
| --- | --- | --- |
| AreaChart | areaChart | {labels, series: [{name, values, color?}]}; overlapping, non-stacked areas anchored at zero |
| DonutChart | donutChart | [{label, value, color?}]; nonnegative shares of a positive total |
| ScatterChart | scatterChart | {series: [{name, points: [{x, y, label?}], color?}]} |
| RadarChart | radarChart | {labels, series: [{name, values, color?}], max?}; 3–16 axes, nonnegative values |
| HistogramChart | histogramChart | {values, bins?, color?}; raw samples, equal-width bins, inclusive last bin |
| HeatmapChart | heatmapChart | {rows, columns, values: number[][], color?}; matching rectangular matrix; opacity encodes value |
| BoxPlotChart | boxplotChart | [{label, values, color?}]; interpolated quartiles, 1.5 IQR whiskers and outliers from raw samples |
| FunnelChart | funnelChart | [{label, value, color?}]; widths relative to the largest stage, in supplied order |
| WaterfallChart | waterfallChart | [{label, value, color?}]; signed changes accumulated from zero |
| TreemapChart | treemapChart | [{label, value?, children?, color?}]; recursive proportional rectangles, positive leaves and derived parent totals |
| BubbleChart | bubbleChart | {series: [{name, points: [{x, y, size, label?}], color?}]}; bubble area proportional to positive size |
| GaugeChart | gaugeChart | {value, min?, max?, label?, color?}; defaults to 0–100 |

Data is bounded and validated before rendering. Charts support item/series colors, palettes, exact values in SVG titles and shared viewer controls. The new charts have static SVG marks, not interactive data editing or animation inside the SVG. Use React data or the playground source to change values. The original chart grammars remain unchanged.

## Color rules

Custom colors accept opaque hexadecimal strings (#RGB or #RRGGBB). Defaults remain theme-aware; the shared --ss-chart-color-1 through --ss-chart-color-8 tokens provide the base palette. Existing uncolored syntax is unchanged. Invalid values produce a readable error. The chart playground provides the native ColorPicker to update the source directly. Chart source remains supported inside Diagram and Markdown diagram fences for compatibility.

## Standalone ColorPicker

```bash
npx softsurface-ui@latest add color-picker
```

```tsx
<ColorPicker label="Accent" defaultValue="#527DAD" name="accent" />
<ColorPicker presentation="inline" showAlpha format="rgb" defaultValue="#527DADCC" />
```

The control accepts `value` or `defaultValue` and reports changes with `onValueChange`. Values and submitted fields are normalized uppercase HEX (#RRGGBB, or #RRGGBBAA with showAlpha). The format prop sets the initial editor mode; switch between HEX, comma-separated RGB/RGBA and HSL/HSLA. Press Enter or leave the editor to commit a valid value. Hue, saturation, brightness and optional opacity have labeled keyboard-operable sliders. Pointer dragging on the color area is an alternative to those sliders. Presets accept supported literal colors. The popover supports Escape and outside dismissal through the shared Popover. Named hidden inputs participate in submission and uncontrolled form reset, but do not implement native required validation. Native className, style, id, ref and data attributes target the outer picker div.
