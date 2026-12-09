import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  loadRegistry,
  resolveFiles,
  resolveDependencies,
} from "../lib/registry.mjs";

const cli = fileURLToPath(
  new URL("../bin/softsurface-ui.mjs", import.meta.url),
);
const generator = fileURLToPath(
  new URL("../scripts/build-registry.mjs", import.meta.url),
);
test("new chart types and ColorPicker resolve independently with no extra packages", async () => {
  const registry = await loadRegistry();
  for (const [name, file] of [
    ["area", "Area"],
    ["donut", "Donut"],
    ["scatter", "Scatter"],
    ["radar", "Radar"],
    ["histogram", "Histogram"],
    ["heatmap", "Heatmap"],
    ["box-plot", "BoxPlot"],
    ["funnel", "Funnel"],
    ["waterfall", "Waterfall"],
    ["treemap", "Treemap"],
    ["bubble", "Bubble"],
    ["gauge", "Gauge"],
  ]) {
    const files = resolveFiles(registry, [name + "-chart"]);
    assert.ok(files.includes("components/charts/" + file + "Chart.tsx"));
    assert.ok(
      files.includes("components/charts/internal/ExtendedChartCanvas.tsx"),
    );
    assert.deepEqual(resolveDependencies(registry, files), {});
  }
  const files = resolveFiles(registry, ["color-picker"]);
  assert.ok(
    files.includes("components/color-picker/internal/ColorPickerPanel.tsx"),
  );
  assert.ok(files.includes("components/color-picker/ColorPicker.module.css"));
  assert.ok(files.every((file) => !file.startsWith("components/diagram/")));
  assert.deepEqual(resolveDependencies(registry, files), {});
});
execFileSync(process.execPath, [generator], { stdio: "pipe" });

test("find-replace resolves its search logic and shared controls independently", async () => {
  const registry = await loadRegistry();
  const files = resolveFiles(registry, ["find-replace"]);
  assert.ok(
    files.includes("components/find-replace/internal/findReplaceIcons.tsx"),
  );
  for (const file of [
    "FindReplace.tsx",
    "FindReplace.module.css",
    "useFindReplace.ts",
    "searchText.ts",
  ]) {
    assert.ok(files.includes("components/find-replace/" + file), file);
  }
  for (const file of [
    "card/Card.tsx",
    "input/Input.tsx",
    "button/Button.tsx",
    "toggle/Toggle.tsx",
    "tooltip/Tooltip.tsx",
    "button-group/ButtonGroup.tsx",
    "separator/Separator.tsx",
  ]) {
    assert.ok(files.includes("components/" + file), file);
  }
  assert.deepEqual(resolveDependencies(registry, files), {});
});

test("sidebar registry resolves all composable primitives without external dependencies", async () => {
  const registry = await loadRegistry();
  const files = resolveFiles(registry, ["sidebar"]);
  assert.equal(
    registry.components.sidebar.entry,
    "components/sidebar/Sidebar.tsx",
  );
  for (const name of [
    "sidebar-header",
    "sidebar-brand",
    "sidebar-content",
    "sidebar-footer",
    "sidebar-toggle",
    "sidebar-group",
    "sidebar-item",
    "sidebar-drawer",
  ]) {
    assert.ok(registry.components[name], name);
    assert.ok(files.includes(registry.components[name].entry), name);
  }
  for (const file of [
    "Sidebar.module.css",
    "sidebarContext.ts",
    "SidebarGroup.tsx",
    "SidebarItem.tsx",
    "SidebarDrawer.tsx",
  ]) {
    assert.ok(files.includes("components/sidebar/" + file), file);
  }
  assert.ok(files.includes("components/card/Card.tsx"));
  assert.ok(files.includes("components/popover/Popover.tsx"));
  assert.ok(files.includes("components/drawer/Drawer.tsx"));
  assert.deepEqual(resolveDependencies(registry, files), {});
});

test("stepper resolves independent source and shared state/focus utilities", async () => {
  const registry = await loadRegistry();
  const files = resolveFiles(registry, ["stepper"]);
  assert.deepEqual(registry.components.stepper.exports, ["Stepper"]);
  for (const file of [
    "components/stepper/Stepper.tsx",
    "components/stepper/Stepper.module.css",
    "utilities/useControllableState.ts",
    "utilities/focusModality.ts",
    "utilities/types.ts",
    "utilities/classes.ts",
  ])
    assert.ok(files.includes(file), file);
  assert.ok(files.every((file) => !file.startsWith("components/button/")));
  assert.deepEqual(resolveDependencies(registry, files), {});
});

test("command palette resolves its independent source and modal utilities", async () => {
  const registry = await loadRegistry();
  const files = resolveFiles(registry, ["command-palette"]);
  for (const file of [
    "CommandPalette.tsx",
    "CommandPalette.module.css",
    "types.ts",
    "internal/CommandResults.tsx",
    "internal/commandSearch.ts",
    "internal/useCommandShortcut.ts",
  ])
    assert.ok(files.includes("components/command-palette/" + file), file);
  assert.ok(files.includes("components/dialog/Dialog.tsx"));
  assert.ok(files.includes("components/input/Input.tsx"));
  assert.ok(files.includes("utilities/modalLayer.ts"));
  assert.deepEqual(resolveDependencies(registry, files), {});
});

test("registry resolves all component sources and their new shared utilities", async () => {
  const registry = await loadRegistry();
  const names = Object.keys(registry.components);
  assert.ok(names.includes("markdown"));
  assert.ok(names.includes("code-block"));
  assert.ok(names.includes("diagram"));
  assert.ok(names.includes("use-case-node"));
  const files = resolveFiles(registry, names);
  for (const file of [
    "utilities/types.ts",
    "utilities/useControllableState.ts",
    "utilities/useMergedRef.ts",
    "utilities/useFormReset.ts",
    "styles/tokens.css",
    "styles/globals.css",
    "styles/typography.module.css",
    "styles/floating.module.css",
    "utilities/useFloatingLayer.ts",
    "utilities/modalLayer.ts",
    "utilities/focusModality.ts",
    "css.d.ts",
  ]) {
    assert.ok(files.includes(file), "Missing " + file);
  }
  assert.ok(
    resolveFiles(registry, ["button"]).includes(
      "components/button/Button.module.css",
    ),
  );
  assert.ok(
    resolveFiles(registry, ["switch"]).includes("utilities/useFormReset.ts"),
  );
  assert.ok(
    resolveFiles(registry, ["dialog"]).includes("utilities/useMergedRef.ts"),
  );
  for (const name of ["button", "checkbox", "radio-group", "switch"]) {
    assert.ok(
      resolveFiles(registry, [name]).includes("styles/typography.module.css"),
    );
  }
  for (const name of [
    "button",
    "checkbox",
    "radio-group",
    "slider",
    "range-slider",
    "switch",
    "input",
    "textarea",
    "dropdown",
    "dropdown-menu",
    "calendar",
    "select",
    "date-picker",
    "date-range-picker",
    "time-picker",
    "date-time-picker",
    "tabs",
    "breadcrumb",
    "accordion",
    "tooltip",
    "resizable",
    "color-picker",
    "diagram",
    "diagram-canvas",
    "markdown",
    "code-block",
    "file-tree",
    "command-palette",
    "dialog",
    "drawer",
    "popover",
    "toast",
  ]) {
    assert.ok(
      resolveFiles(registry, [name]).includes("utilities/focusModality.ts"),
      name + " standalone focus policy",
    );
  }
  for (const name of ["dropdown", "dropdown-menu", "popover", "tooltip"]) {
    const dependencies = resolveFiles(registry, [name]);
    assert.ok(dependencies.includes("styles/floating.module.css"));
    assert.ok(dependencies.includes("utilities/useFloatingLayer.ts"));
    assert.ok(dependencies.includes("utilities/modalLayer.ts"));
  }
  for (const name of [
    "input",
    "textarea",
    "number-input",
    "select",
    "dropdown",
    "date-picker",
    "date-range-picker",
    "time-picker",
    "date-time-picker",
  ]) {
    assert.ok(
      resolveFiles(registry, [name]).includes("styles/fields.module.css"),
      name,
    );
  }
  assert.ok(
    !resolveFiles(registry, ["textarea"]).includes(
      "components/input/internal/NumberedTextarea.tsx",
    ),
  );
  assert.ok(
    resolveFiles(registry, ["code-editor"]).includes(
      "components/code-editor/editorEngine.ts",
    ),
  );
  const editorDependencies = resolveDependencies(
    registry,
    resolveFiles(registry, ["code-editor"]),
  );
  assert.ok(editorDependencies["monaco-editor"]);
  assert.ok(editorDependencies["@shikijs/monaco"]);
  assert.deepEqual(
    resolveDependencies(registry, resolveFiles(registry, ["textarea"])),
    {},
  );
  assert.ok(
    resolveFiles(registry, ["date-range-picker"]).includes(
      "components/calendar/Calendar.tsx",
    ),
  );
  assert.ok(
    resolveFiles(registry, ["range-slider"]).includes(
      "utilities/useFormReset.ts",
    ),
  );
});

test("Markdown resolves lazy imports, nested source components and external dependencies without changing consumer manifests", async () => {
  const registry = await loadRegistry();
  const markdown = resolveFiles(registry, ["markdown"]);
  for (const file of [
    "components/markdown/code/highlight.ts",
    "components/markdown/parser/renderers.tsx",
    "components/markdown/parser/whitespace/sourceLines.ts",
    "components/markdown/parser/whitespace/normalizeBlockquotes.ts",
    "components/markdown/parser/whitespace/preserveWhitespace.ts",
    "components/markdown/extensions/index.ts",
    "components/table/Table.tsx",
    "components/tabs/Tabs.tsx",
  ])
    assert.ok(markdown.includes(file), file);
  const deps = resolveDependencies(registry, markdown);
  for (const name of [
    "react-markdown",
    "remark-gfm",
    "remark-directive",
    "remark-math",
    "katex",
    "shiki",
    "@shikijs/langs",
    "@shikijs/themes",
    "@types/hast",
  ])
    assert.ok(deps[name], name);
  assert.equal(deps.mermaid, undefined);
  assert.equal(deps.dompurify, undefined);
  assert.deepEqual(
    resolveDependencies(registry, resolveFiles(registry, ["button"])),
    {},
  );
  const code = resolveDependencies(
    registry,
    resolveFiles(registry, ["code-block"]),
  );
  assert.ok(code.shiki);
  assert.equal(code.mermaid, undefined);
  assert.equal(code["react-markdown"], undefined);
  const root = await mkdtemp(path.join(tmpdir(), "softsurface-markdown-"));
  try {
    const manifest = JSON.stringify({ name: "consumer", private: true });
    await writeFile(path.join(root, "package.json"), manifest);
    execFileSync(process.execPath, [cli, "init"], { cwd: root, stdio: "pipe" });
    const output = execFileSync(process.execPath, [cli, "add", "markdown"], {
      cwd: root,
      encoding: "utf8",
    });
    assert.match(output, /npm install .*react-markdown/);
    assert.equal(
      await readFile(path.join(root, "package.json"), "utf8"),
      manifest,
    );
    for (const file of markdown)
      assert.equal(
        await readFile(path.join(root, "src/components/ui", file), "utf8"),
        registry.files[file],
      );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("native diagram source is installable without diagram engines or Markdown dependencies", async () => {
  const registry = await loadRegistry();
  const files = resolveFiles(registry, ["diagram"]);
  assert.deepEqual(resolveDependencies(registry, files), {});
  for (const file of [
    "components/diagram/Diagram.tsx",
    "components/diagram/parser/parseDiagram.ts",
    "components/diagram/parser/dataFlowDiagram.ts",
    "components/diagram/nodes/DataFlowNodes.tsx",
    "components/diagram/layout/graphLayout.ts",
    "components/diagram/nodes/UMLNodes.tsx",
    "components/diagram/utilities/exportSvg.ts",
  ])
    assert.ok(files.includes(file), file);
  assert.ok(files.every((file) => !file.startsWith("components/markdown/")));
  const root = await mkdtemp(path.join(tmpdir(), "softsurface-diagram-"));
  try {
    const manifest = JSON.stringify({ name: "consumer", private: true });
    await writeFile(path.join(root, "package.json"), manifest);
    execFileSync(process.execPath, [cli, "init"], { cwd: root, stdio: "pipe" });
    const output = execFileSync(process.execPath, [cli, "add", "diagram"], {
      cwd: root,
      encoding: "utf8",
    });
    assert.doesNotMatch(output, /npm install/);
    assert.equal(
      await readFile(path.join(root, "package.json"), "utf8"),
      manifest,
    );
    for (const file of files)
      assert.equal(
        await readFile(path.join(root, "src/components/ui", file), "utf8"),
        registry.files[file],
      );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI copies new transitive dependencies, and protects customized files", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "softsurface-api-"));
  const run = (...args) =>
    execFileSync(process.execPath, [cli, ...args], {
      cwd: root,
      stdio: "pipe",
    });
  try {
    await writeFile(
      path.join(root, "package.json"),
      JSON.stringify({ name: "consumer", private: true }),
    );
    run("init");
    run("add", "--all");
    const registry = await loadRegistry();
    const files = resolveFiles(registry, Object.keys(registry.components));
    for (const relative of files) {
      assert.equal(
        await readFile(path.join(root, "src/components/ui", relative), "utf8"),
        registry.files[relative],
      );
    }
    const globals = path.join(root, "src/components/ui/styles/globals.css");
    const customGlobals =
      (await readFile(globals, "utf8")) + "\n:root { --ss-accent: red; }\n";
    await writeFile(globals, customGlobals);
    run("init");
    run("add", "button");
    run("update", "button");
    assert.equal(await readFile(globals, "utf8"), customGlobals);
    await rm(globals);
    run("update", "button");
    assert.equal(
      await readFile(globals, "utf8"),
      registry.files["styles/globals.css"],
    );
    const target = path.join(
      root,
      "src/components/ui/components/button/Button.tsx",
    );
    const customized =
      (await readFile(target, "utf8")) + "\n// Local customization\n";
    await writeFile(target, customized);
    assert.throws(() => run("update", "button"));
    assert.equal(await readFile(target, "utf8"), customized);
    run("update", "button", "--overwrite");
    assert.equal(
      await readFile(target, "utf8"),
      registry.files["components/button/Button.tsx"],
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
