export const guidePages = [
  {
    id: "docs-introduction",
    name: "Introduction",
    path: "/docs",
    group: "Getting started",
  },
  {
    id: "installation",
    name: "Installation",
    path: "/docs/installation",
    group: "Getting started",
  },
  {
    id: "cli",
    name: "CLI",
    path: "/docs/cli",
    group: "Getting started",
  },
  {
    id: "ai",
    name: "Agent integration",
    path: "/docs/ai",
    group: "Getting started",
  },
  {
    id: "component-api",
    name: "Component API",
    path: "/docs/component-api",
    group: "Foundations",
  },
  {
    id: "theming",
    name: "Theming",
    path: "/docs/theming",
    group: "Foundations",
  },
  {
    id: "elevation",
    name: "Elevation",
    path: "/docs/elevation",
    group: "Foundations",
  },
  {
    id: "design",
    name: "Styling",
    path: "/docs/design",
    group: "Foundations",
  },
  {
    id: "markdown-guide",
    name: "Markdown syntax",
    path: "/docs/markdown",
    group: "Rich content",
  },
  {
    id: "diagram-guide",
    name: "Diagram syntax",
    path: "/docs/diagrams",
    group: "Rich content",
  },
  {
    id: "chart-guide",
    name: "Chart syntax",
    path: "/docs/charts",
    group: "Rich content",
  },
  {
    id: "patterns",
    name: "Application patterns",
    path: "/docs/patterns",
    group: "Getting started",
  },
] as const;

export const playgroundPages = [
  {
    id: "markdown-playground",
    name: "Markdown Playground",
    path: "/playground/markdown",
    description:
      "Write Markdown and preview rich content, extensions, math and diagrams.",
  },
  {
    id: "diagram-playground",
    name: "Diagram Playground",
    path: "/playground/diagram",
    description:
      "Build native diagrams, inspect relationships and copy or save PNG images.",
  },
  {
    id: "chart-playground",
    name: "Chart Playground",
    path: "/playground/chart",
    description: "Build native charts and customize their colors.",
  },
] as const;

export function pathFor(id: string, section?: string) {
  if (id === "skills") id = "ai";
  const guide = guidePages.find((page) => page.id === id);
  const playground = playgroundPages.find((page) => page.id === id);
  const path =
    guide?.path ??
    playground?.path ??
    (id === "introduction"
      ? "/"
      : id === "components"
        ? "/docs/components"
        : id === "playground"
          ? "/playground/markdown"
          : "/docs/components/" + id);
  return path + (section ? "#" + section : "");
}
export function markdownPath(id: string) {
  const path = pathFor(id);
  return path === "/docs" ? "/docs/index.md" : path + ".md";
}
