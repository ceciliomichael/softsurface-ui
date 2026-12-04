import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { loadRegistry, resolveFiles } from "../lib/registry.mjs";

const cli = fileURLToPath(
  new URL("../bin/softsurface-ui.mjs", import.meta.url),
);
const generator = fileURLToPath(
  new URL("../scripts/build-registry.mjs", import.meta.url),
);
execFileSync(process.execPath, [generator], { stdio: "pipe" });

test("registry resolves all component sources and their new shared utilities", async () => {
  const registry = await loadRegistry();
  const names = Object.keys(registry.components);
  assert.equal(names.length, 43);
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
