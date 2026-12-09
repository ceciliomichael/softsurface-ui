import { examples } from "./examples";
import { guidePages, playgroundPages } from "../content/routes";
import index from "../content/index.generated.json";

export const foundations = guidePages;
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
export const playgrounds = playgroundPages;
export const destinations = [
  { id: "docs-introduction", name: "Docs" },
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
export function sidebarSectionFor(page: string) {
  const destination = destinationFor(page);
  if (destination === "installation") return "docs";
  if (destination === "components") return "components";
  return destination;
}
export const searchEntries = [
  ...index.search,
  ...playgrounds.map((item) => ({
    ...item,
    group: "Playground",
    keywords: [item.id],
  })),
  {
    id: "introduction",
    name: "Overview",
    path: "/",
    description: "SoftSurfaceUI library overview.",
    group: "Getting started",
    keywords: ["home"],
  },
];
export const validPages = new Set([
  ...searchEntries.map((item) => item.id),
  "playground",
  "skills",
]);
