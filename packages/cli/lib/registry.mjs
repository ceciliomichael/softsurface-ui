import path from "node:path";
import fs from "node:fs/promises";

export async function loadRegistry() {
  return JSON.parse(
    await fs.readFile(new URL("../registry.json", import.meta.url), "utf8"),
  );
}
export function resolveFiles(registry, names) {
  const files = new Set([
    "styles/tokens.css",
    "styles/globals.css",
    "css.d.ts",
  ]);
  function visit(file) {
    if (files.has(file)) return;
    if (!Object.hasOwn(registry.files, file))
      throw new Error("Missing registry file: " + file);
    files.add(file);
    if (!/\.(?:tsx?|css)$/.test(file)) return;
    const source = registry.files[file];
    for (const match of source.matchAll(
      file.endsWith(".css")
        ? /(?:from\s*|@import\s*)["'](\.[^"']+)["']/g
        : /(?:from\s*|import\s*(?:\(\s*)?)["'](\.[^"']+)["']/g,
    )) {
      const base = path.posix.normalize(
        path.posix.join(path.posix.dirname(file), match[1]),
      );
      const resolved = [base, base + ".tsx", base + ".ts"].find((candidate) =>
        Object.hasOwn(registry.files, candidate),
      );
      if (!resolved)
        throw new Error("Unresolved dependency: " + file + " -> " + base);
      visit(resolved);
    }
  }
  for (const name of names) {
    if (!Object.hasOwn(registry.components, name))
      throw new Error("Unknown component: " + name);
    visit(registry.components[name].entry);
  }
  return [...files].sort();
}

export function resolveDependencies(registry, files) {
  const dependencies = {};
  for (const file of files) Object.assign(dependencies, registry.dependencies?.[file] ?? {});
  return Object.fromEntries(Object.entries(dependencies).sort(([a], [b]) => a.localeCompare(b)));
}
