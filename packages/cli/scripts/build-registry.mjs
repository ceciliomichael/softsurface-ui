import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../ui/src/", import.meta.url));
const registry = { version: 1, components: {}, files: {} };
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
  const match = /^components\/([^/]+)\/([^/]+)\.tsx$/.exec(file);
  if (!match) continue;
  const [, name] = match;
  registry.components[name] = {
    entry: file,
    exports: [...registry.files[file].matchAll(/export function (\w+)/g)].map(
      (m) => m[1],
    ),
  };
}
for (const [name, entry] of Object.entries(registry.components)) {
  for (const symbol of entry.exports) {
    const alias = symbol.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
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
