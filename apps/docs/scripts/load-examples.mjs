// Evaluate trusted documentation metadata, not rendered previews. The same
// examples and usage builders power the website and the generated reference.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const require = createRequire(import.meta.url);
const cache = new Map();
const uiRoot = path.join(root, "packages/ui/src");
const previewExports = new Proxy(
  {},
  {
    get(_target, name) {
      if (name === "__esModule") return true;
      if (name === "createTextMetrics") {
        return load(
          path.join(uiRoot, "components/diagram/layout/textMetrics.ts"),
        ).createTextMetrics;
      }
      // JSX preview components are never rendered during generation.
      return function PreviewOnly() {
        throw new Error("Unexpected preview execution: " + String(name));
      };
    },
  },
);

function resolveLocal(specifier, from) {
  const base = path.resolve(path.dirname(from), specifier);
  if (base === uiRoot) return base;
  for (const candidate of [
    base,
    base + ".ts",
    base + ".tsx",
    path.join(base, "index.ts"),
    path.join(base, "index.tsx"),
  ]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile())
      return candidate;
  }
  throw new Error("Cannot resolve " + specifier + " from " + from);
}
function load(file) {
  if (file === uiRoot) return previewExports;
  if (file.endsWith(".css")) return {};
  if (cache.has(file)) return cache.get(file).exports;
  const mod = { exports: {} };
  cache.set(file, mod);
  const output = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
    fileName: file,
  }).outputText;
  const localRequire = (specifier) => {
    if (specifier.startsWith(".")) return load(resolveLocal(specifier, file));
    return require(specifier);
  };
  new Function("require", "module", "exports", output)(
    localRequire,
    mod,
    mod.exports,
  );
  return mod.exports;
}

export function loadExamples() {
  const base = path.join(root, "apps/docs/src/components");
  return {
    ...load(path.join(base, "examples.tsx")),
    ...load(path.join(base, "reference/exampleUsage.ts")),
    ...load(path.join(base, "apiConventions.ts")),
    ...load(path.join(root, "apps/docs/src/content/routes.ts")),
  };
}
