import {
  AreaChart,
  DonutChart,
  ScatterChart,
  RadarChart,
  HistogramChart,
  HeatmapChart,
  BoxPlotChart,
  FunnelChart,
  WaterfallChart,
  TreemapChart,
  BubbleChart,
  GaugeChart,
} from "../../../../../packages/ui/src";
import type { ExtendedChartDataMap } from "../../../../../packages/ui/src/components/charts/internal/chartModels";
export const extendedChartData = {
  area: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    series: [
      {
        name: "Revenue",
        values: [30, 52, 45, 76, 88],
      },
      {
        name: "Target",
        values: [25, 45, 60, 75, 90],
      },
    ],
  },
  donut: [
    {
      label: "Complete",
      value: 42,
    },
    {
      label: "Active",
      value: 28,
    },
    {
      label: "Planned",
      value: 30,
    },
  ],
  scatter: {
    series: [
      {
        name: "Campaign A",
        points: [
          {
            x: 1,
            y: 4,
          },
          {
            x: 3,
            y: 8,
          },
          {
            x: 5,
            y: 7,
          },
          {
            x: 6,
            y: 12,
          },
          {
            x: 8,
            y: 16,
          },
        ],
      },
      {
        name: "Campaign B",
        points: [
          {
            x: 2,
            y: 3,
          },
          {
            x: 4,
            y: 5,
          },
          {
            x: 7,
            y: 9,
          },
        ],
      },
    ],
  },
  radar: {
    labels: ["Speed", "Reliability", "Cost", "Quality", "Coverage"],
    max: 100,
    series: [
      {
        name: "Product A",
        values: [85, 92, 60, 76, 88],
      },
      {
        name: "Product B",
        values: [70, 80, 92, 90, 65],
      },
    ],
  },
  histogram: {
    values: [
      12, 14, 15, 15, 16, 18, 18, 19, 19, 20, 21, 21, 22, 23, 24, 24, 25, 26,
      28, 30,
    ],
    bins: 7,
  },
  heatmap: {
    rows: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    columns: ["09:00", "11:00", "13:00", "15:00"],
    values: [
      [12, 25, 16, 28],
      [20, 29, 33, 21],
      [18, 35, 42, 30],
      [24, 30, 36, 45],
      [8, 22, 18, 12],
    ],
  },
  boxplot: [
    {
      label: "Team A",
      values: [12, 14, 15, 16, 17, 18, 19, 21, 37],
    },
    {
      label: "Team B",
      values: [8, 10, 11, 13, 14, 16, 18, 19],
    },
    {
      label: "Team C",
      values: [13, 18, 19, 22, 25, 27, 29],
    },
  ],
  funnel: [
    {
      label: "Visitors",
      value: 1000,
    },
    {
      label: "Sign-ups",
      value: 420,
    },
    {
      label: "Trials",
      value: 210,
    },
    {
      label: "Customers",
      value: 86,
    },
  ],
  waterfall: [
    {
      label: "Opening",
      value: 100,
    },
    {
      label: "Sales",
      value: 55,
    },
    {
      label: "Costs",
      value: -28,
    },
    {
      label: "Refunds",
      value: -12,
    },
    {
      label: "Other",
      value: 16,
    },
  ],
  treemap: [
    {
      label: "Engineering",
      children: [
        {
          label: "Platform",
          value: 32,
        },
        {
          label: "Product",
          value: 24,
        },
      ],
    },
    {
      label: "Operations",
      children: [
        {
          label: "Support",
          value: 20,
        },
        {
          label: "Finance",
          value: 12,
        },
      ],
    },
    {
      label: "Sales",
      value: 12,
    },
  ],
  bubble: {
    series: [
      {
        name: "Markets",
        points: [
          {
            x: 10,
            y: 25,
            size: 8,
            label: "North",
          },
          {
            x: 25,
            y: 40,
            size: 32,
            label: "South",
          },
          {
            x: 40,
            y: 18,
            size: 16,
            label: "West",
          },
          {
            x: 48,
            y: 52,
            size: 50,
            label: "East",
          },
        ],
      },
    ],
  },
  gauge: {
    label: "Target attainment",
    value: 78,
    min: 0,
    max: 100,
  },
} satisfies ExtendedChartDataMap;
export const extendedChartComponents = {
  area: AreaChart,
  donut: DonutChart,
  scatter: ScatterChart,
  radar: RadarChart,
  histogram: HistogramChart,
  heatmap: HeatmapChart,
  boxplot: BoxPlotChart,
  funnel: FunnelChart,
  waterfall: WaterfallChart,
  treemap: TreemapChart,
  bubble: BubbleChart,
  gauge: GaugeChart,
};
export const extendedChartLabels = {
  area: "Area Chart",
  donut: "Donut Chart",
  scatter: "Scatter Chart",
  radar: "Radar Chart",
  histogram: "Histogram Chart",
  heatmap: "Heatmap Chart",
  boxplot: "Box Plot Chart",
  funnel: "Funnel Chart",
  waterfall: "Waterfall Chart",
  treemap: "Treemap Chart",
  bubble: "Bubble Chart",
  gauge: "Gauge Chart",
};
export const extendedChartPresets = {
  area:
    "areaChart\n" + JSON.stringify({ data: extendedChartData.area }, null, 2),
  donut:
    "donutChart\n" + JSON.stringify({ data: extendedChartData.donut }, null, 2),
  scatter:
    "scatterChart\n" +
    JSON.stringify({ data: extendedChartData.scatter }, null, 2),
  radar:
    "radarChart\n" + JSON.stringify({ data: extendedChartData.radar }, null, 2),
  histogram:
    "histogramChart\n" +
    JSON.stringify({ data: extendedChartData.histogram }, null, 2),
  heatmap:
    "heatmapChart\n" +
    JSON.stringify({ data: extendedChartData.heatmap }, null, 2),
  boxplot:
    "boxplotChart\n" +
    JSON.stringify({ data: extendedChartData.boxplot }, null, 2),
  funnel:
    "funnelChart\n" +
    JSON.stringify({ data: extendedChartData.funnel }, null, 2),
  waterfall:
    "waterfallChart\n" +
    JSON.stringify({ data: extendedChartData.waterfall }, null, 2),
  treemap:
    "treemapChart\n" +
    JSON.stringify({ data: extendedChartData.treemap }, null, 2),
  bubble:
    "bubbleChart\n" +
    JSON.stringify({ data: extendedChartData.bubble }, null, 2),
  gauge:
    "gaugeChart\n" + JSON.stringify({ data: extendedChartData.gauge }, null, 2),
};
