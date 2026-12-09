import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../ui/src/", import.meta.url));
const registry = { version: 1, components: {}, files: {}, dependencies: {} };
const manifest = JSON.parse(
  await fs.readFile(path.join(root, "../package.json"), "utf8"),
);
async function walk(dir) {
  for (const entry of await fs.readdir(path.join(root, dir), {
    withFileTypes: true,
  })) {
    const relative = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) await walk(relative);
    else
      registry.files[relative] = await fs.readFile(
        path.join(root, relative),
        "utf8",
      );
  }
}
for (const dir of ["components", "utilities", "styles"]) await walk(dir);
registry.files["css.d.ts"] = await fs.readFile(
  path.join(root, "css.d.ts"),
  "utf8",
);
for (const file of Object.keys(registry.files)) {
  if (file === "components/diagram/nodes/EntityAttributes.tsx") continue;
  if (
    /^components\/(?:diagram\/(?:nodes\/|edges\/)?|charts\/|sidebar\/)[^/]+\.tsx$/.test(
      file,
    )
  ) {
    const symbols = [
      ...registry.files[file].matchAll(/export function ([A-Z]\w*)/g),
    ].map((m) => m[1]);
    for (const symbol of symbols) {
      const name = symbol
        .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .toLowerCase();
      registry.components[name] = { entry: file, exports: [symbol] };
    }
    continue;
  }
  const match = /^components\/([^/]+)\/([^/]+)\.tsx$/.exec(file);
  if (
    !match &&
    /^components\/markdown\/(?:typography|lists|code|tables|callouts|media|math|diagrams|extensions)\/[^/]+\.tsx$/.test(
      file,
    )
  ) {
    const symbols = [
      ...registry.files[file].matchAll(/export function (\w+)/g),
    ].map((m) => m[1]);
    for (const symbol of symbols) {
      const name = symbol
        .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .toLowerCase();
      registry.components[name] = { entry: file, exports: [symbol] };
    }
  }
  if (!match) continue;
  const [, name] = match;
  registry.components[name] = {
    entry: file,
    exports: [...registry.files[file].matchAll(/export function (\w+)/g)].map(
      (m) => m[1],
    ),
  };
}
// Capture external imports per file so installing an ordinary component does
// not pull in Markdown engines. Type-only imports may require @types packages.
for (const [file, source] of Object.entries(registry.files)) {
  if (!/\.(?:tsx?|css)$/.test(file)) continue;
  const dependencies = {};
  const imports = source.matchAll(
    /(?:\bfrom\s*|\bimport\s*(?:\(\s*)?|@import\s*)["']([^"']+)["']/g,
  );
  for (const [, specifier] of imports) {
    if (specifier.startsWith(".") || specifier.startsWith("node:")) continue;
    const parts = specifier.split("/");
    const name = parts.slice(0, specifier.startsWith("@") ? 2 : 1).join("/");
    if (["react", "react-dom"].includes(name)) continue;
    const version = manifest.dependencies?.[name];
    if (version) dependencies[name] = { version };
    const types = "@types/" + name.replace(/^@/, "").replace("/", "__");
    if (manifest.devDependencies?.[types])
      dependencies[types] = {
        version: manifest.devDependencies[types],
        dev: true,
      };
  }
  if (Object.keys(dependencies).length)
    registry.dependencies[file] = dependencies;
}
for (const [name, entry] of Object.entries(registry.components)) {
  for (const symbol of entry.exports) {
    const alias = symbol
      .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
      .toLowerCase();
    if (alias !== name) registry.components[alias] = entry;
  }
}
await fs.writeFile(
  new URL("../registry.json", import.meta.url),
  JSON.stringify(registry, null, 2) + "\n",
);
console.log(
  "Generated registry: " +
    Object.keys(registry.components).length +
    " component names.",
);
