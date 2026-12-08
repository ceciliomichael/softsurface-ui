import { examples } from "./examples";

export const foundations = [
  { id: "installation", name: "Installation" },
  { id: "component-api", name: "Component API" },
  { id: "theming", name: "Theming" },
  { id: "elevation", name: "Elevation" },
  { id: "markdown-guide", name: "Markdown syntax" },
  { id: "diagram-guide", name: "Diagram syntax" },
  { id: "chart-guide", name: "Chart syntax" },
];
export const groups = [
  "Actions",
  "Forms",
  "Navigation",
  "Data display",
  "Feedback",
  "Overlays",
  "Markdown",
  "Diagram",
  "Charts",
];
export const playgrounds = [
  {
    id: "markdown-playground",
    name: "Markdown Playground",
    description:
      "Write Markdown and preview rich content, extensions, math and diagrams.",
  },
  {
    id: "diagram-playground",
    name: "Diagram Playground",
    description:
      "Build native diagrams, inspect relationships and copy or save PNG images.",
  },
  {
    id: "chart-playground",
    name: "Chart Playground",
    description: "Build 15 native chart types and customize their colors.",
  },
];
export const destinations = [
  { id: "introduction", name: "Overview" },
  { id: "installation", name: "Docs" },
  { id: "components", name: "Components" },
  { id: "playground", name: "Playground" },
];
export const componentEntries = examples.filter(
  (item) => !playgrounds.some((p) => p.id === item.id),
);
export function destinationFor(page: string) {
  if (page === "introduction") return "introduction";
  if (foundations.some((item) => item.id === page)) return "installation";
  if (page === "playground" || playgrounds.some((item) => item.id === page))
    return "playground";
  return "components";
}
export const searchEntries = [
  ...destinations.filter((item) => item.id !== "installation"),
  ...foundations.map((item) => ({ ...item, group: "Guides" })),
  ...componentEntries,
  ...playgrounds.map((item) => ({ ...item, group: "Playground" })),
];
export const validPages = new Set(searchEntries.map((item) => item.id));
export function sectionId(page: string, section: string) {
  return page + "/" + section;
}
