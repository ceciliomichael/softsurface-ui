import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadExamples } from "./load-examples.mjs";
import { createApiReader } from "./component-api.mjs";
import {
  resolveFiles,
  resolveDependencies,
} from "../../../packages/cli/lib/registry.mjs";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const publicDir = path.join(root, "apps/docs/public");
const generated = path.join(root, "apps/docs/src/content/generated.json");
const read = async (file) =>
  (await fs.readFile(path.join(root, file), "utf8")).replaceAll("\r\n", "\n");
const write = async (file, value) => {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, value);
};
const publish = (file, value) => write(path.join(publicDir, file), value);
const registry = JSON.parse(await read("packages/cli/registry.json"));
const version = JSON.parse(await read("packages/cli/package.json")).version;
const {
  examples,
  makeUsage,
  customizations,
  customizationTargets,
  additionalApi,
  guidePages,
  playgroundPages,
  pathFor,
  markdownPath,
} = loadExamples();
const apiFor = createApiReader(root, registry);
const slug = (name) =>
  name
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
const cell = (value) =>
  String(value ?? "")
    .replaceAll("|", "\\|")
    .replaceAll("\n", " ");
const table = (columns, rows) =>
  [
    "| " + columns.join(" | ") + " |",
    "| " + columns.map(() => "---").join(" | ") + " |",
    ...rows.map((row) => "| " + row.map(cell).join(" | ") + " |"),
  ].join("\n");
const fence = (content, lang = "tsx") => {
  const size = Math.max(
    3,
    ...[...content.matchAll(/`+/g)].map((m) => m[0].length + 1),
  );
  const ticks = "`".repeat(size);
  return ticks + lang + "\n" + content.trimEnd() + "\n" + ticks;
};
const sourceNotice =
  "Reference for source CLI version " +
  version +
  ". This does not confirm npm publication. The installed source and registry remain authoritative.";
const examplesById = new Map(
  examples
    .filter((e) => !playgroundPages.some((p) => p.id === e.id))
    .map((e) => [e.id, e]),
);
const components = [];
const pages = [];
const guideSources = {
  "docs-introduction": "docs/guides/INTRODUCTION.md",
  installation: "docs/guides/INSTALLATION.md",
  cli: "docs/guides/CLI.md",
  "component-api": "docs/guides/COMPONENT_API.md",
  theming: "docs/guides/THEMING.md",
  elevation: "docs/guides/ELEVATION.md",
  design: "docs/guides/STYLING.md",
  "markdown-guide": "docs/guides/MARKDOWN.md",
  "diagram-guide": "docs/guides/DIAGRAMS.md",
  "chart-guide": "docs/guides/CHARTS.md",
  patterns: "docs/guides/PATTERNS.md",
  ai: "docs/guides/AI.md",
};
const linkMap = {
  "MARKDOWN.md": "/docs/markdown",
  "DIAGRAM.md": "/docs/diagrams",
  "CHARTS.md": "/docs/charts",
  "DESIGN.md": "/docs/design",
  "COMPONENT_API.md": "/docs/component-api",
  "llms.txt": "/llms.txt",
  "ARCHITECTURE.md": "/docs/architecture.md",
  "ROADMAP.md": "/docs/roadmap.md",
};
const normalizeLinks = (text) =>
  text.replace(
    /\]\((?:\.\/|docs\/)?([A-Z_]+\.md|llms\.txt)(#[^)]*)?\)/g,
    (match, name, hash) =>
      linkMap[name] ? "](" + linkMap[name] + (hash ?? "") + ")" : match,
  );
const skills = [
  {
    id: "softsurface-ui",
    title: "SoftSurfaceUI",
    description:
      "Complete component, design, rich content and implementation reference.",
    refs: {
      "installation.md": "installation",
      "cli.md": "cli",
      "component-api.md": "component-api",
      "design.md": "design",
      "theming.md": "theming",
      "elevation.md": "elevation",
      "tokens.md": null,
      "patterns.md": "patterns",
      "markdown.md": "markdown-guide",
      "diagrams.md": "diagram-guide",
      "charts.md": "chart-guide",
      "components/index.md": "components",
    },
  },
];

function addPage(id, title, group, content, description = "") {
  const url = pathFor(id);
  pages.push({
    id,
    title,
    group,
    path: url,
    markdownPath: markdownPath(id),
    description,
    content,
  });
}

const technicalSources = {
  "component-api.md": "COMPONENT_API.md",
  "design.md": "DESIGN.md",
  "markdown.md": "docs/MARKDOWN.md",
  "diagrams.md": "docs/DIAGRAM.md",
  "charts.md": "docs/CHARTS.md",
};
const technicalReferences = new Map();
for (const [file, source] of Object.entries(technicalSources)) {
  technicalReferences.set(file, normalizeLinks(await read(source)));
}
technicalReferences.set(
  "tokens.md",
  "# CSS tokens\n\n" +
    fence(await read("packages/ui/src/styles/tokens.css"), "css") +
    "\n",
);
for (const [file, content] of technicalReferences) {
  await publish("docs/reference/" + file, content);
}

for (const guide of guidePages) {
  let content = normalizeLinks(await read(guideSources[guide.id])).replace(
    /^---\n[\s\S]*?\n---\n+/,
    "",
  );
  // Use stable public page titles regardless of the original repository title.
  content = content.replace(/^# .+\n/, "# " + guide.name + "\n");
  addPage(guide.id, guide.name, guide.group, content);
}

const ids = [
  ...new Set([
    ...examplesById.keys(),
    ...Object.keys(registry.components).sort(),
  ]),
];
for (const id of ids) {
  const item = examplesById.get(id);
  const entry = registry.components[id];
  if (!entry)
    throw new Error("Documented component is absent from registry: " + id);
  const name = item?.name ?? entry.exports.find((n) => slug(n) === id) ?? id;
  const group = item?.group ?? "Registry entries";
  const description =
    item?.description ??
    "Source-copy registry entry. See the exported declarations and related component documentation.";
  const usage = item ? makeUsage(item) : null;
  const customization = customizations[id];
  const variantUsage =
    item && customization
      ? makeUsage({ ...item, code: customization.code }, true)
      : null;
  const installIds = [
    ...new Set(
      [
        id,
        ...(usage?.ids ?? "").split(" "),
        ...(variantUsage?.ids ?? "").split(" "),
      ].filter(Boolean),
    ),
  ];
  const deps = resolveDependencies(
    registry,
    resolveFiles(registry, installIds),
  );
  const manual = [
    ...new Map(
      [
        ...(item?.api ?? []),
        ...(additionalApi[id] ?? []),
        ...(customization?.api ?? []),
      ].map((row) => [row[0], row]),
    ).values(),
  ];
  const api = entry.exports.map((symbol) => ({
    symbol,
    ...apiFor(entry, symbol),
  }));
  const primary = api.find((a) => slug(a.symbol) === id) ?? api[0];
  const record = {
    id,
    name,
    group,
    description,
    preview: !!item,
    entry: entry.entry,
    exports: entry.exports,
    installIds,
    dependencies: deps,
    hasIcons: !!(usage?.hasIcons || variantUsage?.hasIcons),
    target:
      customizationTargets[id] ??
      "See the exported declaration and native element.",
    api,
    manual,
    primaryType: primary?.typeName ?? "",
    usage: usage?.code ?? "",
    variantUsage: variantUsage?.code ?? "",
    note: customization?.note ?? "",
  };
  components.push(record);
  let content =
    "# " +
    name +
    "\n\n" +
    description +
    "\n\n" +
    sourceNotice +
    "\n\n## Installation\n\n" +
    fence("npx softsurface-ui@latest add " + installIds.join(" "), "bash");
  content +=
    "\n\n## Local imports and exports\n\n" +
    fence(
      "import { " +
        entry.exports.join(", ") +
        ' } from "./components/ui/' +
        entry.entry.replace(/\.tsx?$/, "") +
        '";',
    );
  content +=
    "\n\nAdjust paths to your configured directory. Load globals.css once.\n\n";
  const depRows = Object.entries(deps).map(([n, d]) => [
    n,
    d.version,
    d.dev ? "Development" : "Runtime",
  ]);
  if (depRows.length)
    content +=
      "### External dependencies\n\n" +
      table(["Package", "Version range", "Kind"], depRows) +
      "\n\n";
  if (record.hasIcons)
    content +=
      "Examples optionally use react-icons; install it or substitute your own SVGs.\n\n";
  if (usage) content += "## Usage\n\n" + fence(usage.code) + "\n\n";
  if (variantUsage)
    content +=
      "## Variants and customization\n\n" +
      (record.note ? record.note + "\n\n" : "") +
      fence(variantUsage.code) +
      "\n\n";
  content +=
    "## API reference\n\nNative attributes, ref and customization target: " +
    record.target +
    "\n\n";
  for (const a of api) {
    content +=
      "### " + a.symbol + (a.typeName ? " (" + a.typeName + ")" : "") + "\n\n";
    if (a.props.length)
      content +=
        table(
          ["Property", "Type", "Default / required", "Description"],
          a.props.map((p) => [p.name, p.type, p.defaultValue, p.description]),
        ) + "\n\n";
    else
      content +=
        "See the exported function/type declaration in the local source for its signature.\n\n";
  }
  if (manual.length)
    content +=
      "### Usage notes and documented defaults\n\n" +
      table(["Property", "Type / options", "Default"], manual) +
      "\n\n";
  content +=
    "## Accessibility and verification\n\nPreserve the native semantics and accessible names described in the [component API conventions](/docs/component-api). Check keyboard operation, responsive layout and both themes. Review the installed source before customizing or updating.\n";
  addPage(id, name, group, content, description);
}

const index =
  "# Components\n\n" +
  sourceNotice +
  "\n\n" +
  table(
    ["CLI ID", "Exports", "Source file"],
    components.map((c) => [
      "[" + c.id + "](" + pathFor(c.id) + ")",
      c.exports.join(", "),
      c.entry,
    ]),
  ) +
  "\n";
addPage("components", "Component catalog", "Components", index);
// The repository skill must include its references before being published to GitHub.
// Public resources are identical copies, not an independent documentation source.
const skill = skills[0];
const skillBase = "skills/" + skill.id;
const referencePaths = new Map();
for (const [file, id] of Object.entries(skill.refs)) {
  const page = pages.find((p) => p.id === id);
  if (page) referencePaths.set(page.path, file);
}
for (const component of components)
  referencePaths.set(
    pathFor(component.id),
    "components/" + component.id + ".md",
  );
for (const file of technicalReferences.keys())
  referencePaths.set("/docs/reference/" + file.replace(/\.md$/, ""), file);
function localReferences(content, file) {
  return content.replace(
    /\]\((\/docs(?:\/[^)# ]*)?)(#[^)]*)?\)/g,
    (match, target, hash) => {
      const reference = referencePaths.get(target.replace(/\.md$/, ""));
      if (!reference) return match;
      return (
        "](" +
        path.posix.relative(path.posix.dirname(file), reference) +
        (hash ?? "") +
        ")"
      );
    },
  );
}
async function writeSkillReference(file, content) {
  const relative = skillBase + "/references/" + file;
  const local = localReferences(content, file);
  await write(path.join(root, relative), local);
  await publish(relative, local);
}
await fs.rm(path.join(publicDir, "skills"), { recursive: true, force: true });
await publish(skillBase + "/SKILL.md", await read(skillBase + "/SKILL.md"));
for (const [file, id] of Object.entries(skill.refs)) {
  const content =
    technicalReferences.get(file) ??
    pages.find((page) => page.id === id)?.content;
  if (!content) throw new Error("Missing skill reference: " + file);
  await writeSkillReference(file, content);
}
for (const component of components) {
  await writeSkillReference(
    "components/" + component.id + ".md",
    pages.find((page) => page.id === component.id).content,
  );
}
// Keep the old Markdown URL useful without creating a second documentation page.
await publish("docs/skills.md", pages.find((page) => page.id === "ai").content);

for (const page of pages)
  await publish(page.markdownPath.slice(1), page.content);
await publish(
  "docs/architecture.md",
  normalizeLinks(await read("ARCHITECTURE.md")),
);
await publish("docs/roadmap.md", await read("docs/ROADMAP.md"));
await publish(
  "docs/registry.json",
  JSON.stringify(
    {
      version,
      entries: components.map(
        ({ id, entry, exports, dependencies, installIds }) => ({
          id,
          entry,
          exports,
          dependencies,
          installIds,
        }),
      ),
    },
    null,
    2,
  ),
);
const origin = process.env.NEXT_PUBLIC_DOCS_URL?.replace(/\/+$/, "") ?? "";
if (origin && !/^https?:\/\/[^/]+$/.test(origin))
  throw new Error("NEXT_PUBLIC_DOCS_URL must be an HTTP(S) origin");
const absolute = (value) => origin + value;
const groups = new Map();
for (const page of pages) {
  if (!groups.has(page.group)) groups.set(page.group, []);
  groups.get(page.group).push(page);
}
let llms =
  "# SoftSurfaceUI\n\n> Source-owned React and TypeScript components, CSS Modules, shared tokens, native Markdown, diagrams and charts.\n\n" +
  sourceNotice +
  "\n\nUse local imports. Read the CLI safety rules before updating.\n";
for (const [group, entries] of groups)
  llms +=
    "\n## " +
    group +
    "\n\n" +
    entries
      .map(
        (p) =>
          "- [" +
          p.title +
          "](" +
          absolute(p.markdownPath) +
          "): " +
          (p.description || "Documentation reference"),
      )
      .join("\n") +
    "\n";
llms +=
  "\n## Agent skills\n\n" +
  skills
    .map(
      (s) =>
        "- [" +
        s.title +
        "](" +
        absolute("/skills/" + s.id + "/SKILL.md") +
        "): " +
        s.description,
    )
    .join("\n") +
  "\n\n## Optional\n\n- [Full documentation](" +
  absolute("/llms-full.txt") +
  ")\n- [Registry manifest](" +
  absolute("/docs/registry.json") +
  ")\n";
llms +=
  "\n## Detailed technical references\n\n" +
  [...technicalReferences.keys()]
    .map(
      (file) => "- [" + file + "](" + absolute("/docs/reference/" + file) + ")",
    )
    .join("\n") +
  "\n";
await publish("llms.txt", llms);
await publish(
  "llms-full.txt",
  "# SoftSurfaceUI full reference\n\n" +
    sourceNotice +
    "\n\n" +
    [...pages.map((p) => p.content), ...technicalReferences.values()].join(
      "\n\n---\n\n",
    ),
);
await write(
  generated,
  JSON.stringify(
    {
      version,
      pages,
      components,
      skills: skills.map(({ id, title, description }) => ({
        id,
        title,
        description,
      })),
    },
    null,
    2,
  ) + "\n",
);
const search = pages.map((page) => {
  const component = components.find((c) => c.id === page.id);
  const keywords = component
    ? [
        page.id,
        component.entry,
        ...component.exports,
        ...component.api.flatMap((api) =>
          api.props.map(
            (prop) => prop.name + " " + prop.type + " " + prop.description,
          ),
        ),
        ...component.manual.map((row) => row.join(" ")),
        component.note,
      ]
    : [page.id, page.content.replace(/^```[\s\S]*?^```/gm, "").slice(0, 48000)];
  return {
    id: page.id,
    name: page.title,
    group: page.group,
    path: page.path,
    description: page.description,
    keywords,
  };
});
await write(
  path.join(root, "apps/docs/src/content/index.generated.json"),
  JSON.stringify(
    {
      version,
      search,
      registryEntries: components
        .filter((c) => !c.preview)
        .map(({ id, name, entry, exports, description }) => ({
          id,
          name,
          entry,
          exports,
          description,
        })),
      skills: skills.map(({ id, title, description }) => ({
        id,
        title,
        description,
      })),
    },
    null,
    2,
  ) + "\n",
);
console.log(
  "Generated " +
    pages.length +
    " documentation pages, " +
    components.length +
    " registry references and " +
    skills.length +
    " skills.",
);
