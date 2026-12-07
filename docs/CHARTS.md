# Charts

Charts are separate from diagrams in the component catalog and playground. XYChart, PieChart and GanttChart use the same native React/SVG viewer, including source display, zoom, pan, expanded view and PNG copy. No chart engine dependency is required.

Install the desired component:

```bash
npx softsurface-ui@latest add xy-chart pie-chart gantt-chart
```

Import from the installed components/ui/components/charts folder. All three components accept either source (string) or structured data, title, showSource and native div attributes/ref.

## XY charts

```text
xychart-beta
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

## Color rules

Custom colors accept opaque hexadecimal strings (#RGB or #RRGGBB). Defaults remain theme-aware; the shared --ss-chart-color-1 through --ss-chart-color-8 tokens provide the base palette. Existing uncolored syntax is unchanged. Invalid values produce a readable error. The chart playground provides color inputs that update the source directly. Chart source remains supported inside Diagram and Markdown diagram fences for compatibility.
