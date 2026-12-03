import fs from "node:fs/promises";
import path from "node:path";
import { safePath } from "./project.mjs";

const relative = (root, file) =>
  path.relative(root, file).split(path.sep).join("/");
const extensions = ["tsx", "ts", "jsx", "js", "mjs"];

async function existing(project, name) {
  const file = await safePath(project.root, name);
  try {
    if ((await fs.stat(file)).isFile()) return file;
  } catch (error) {
    if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
  }
  return null;
}

function resolveLocal(project, importer, specifier) {
  if (!specifier.startsWith("./") && !specifier.startsWith("../")) return null;
  const name = relative(
    project.root,
    path.resolve(path.dirname(importer), specifier),
  );
  if (!name || name.startsWith("../") || name === ".." || path.isAbsolute(name))
    return null;
  return name;
}

function isCss(name) {
  return name.endsWith(".css") && !name.endsWith(".module.css");
}

function cssImports(source) {
  return [
    ...source
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .matchAll(/@import\s+(?:url\(\s*)?(?:["']([^"']+)["']|([^\s;)]+))/g),
  ].map((match) => match[1] ?? match[2]);
}

async function includesShared(project, file, shared, seen = new Set()) {
  if (file === shared) return true;
  if (seen.has(file)) return false;
  seen.add(file);
  const source = await fs.readFile(file, "utf8");
  for (const specifier of cssImports(source)) {
    if (/^(?:[a-z]+:|\/|#)/i.test(specifier)) continue;
    const name = resolveLocal(
      project,
      file,
      specifier.startsWith(".") ? specifier : "./" + specifier,
    );
    if (!name || !isCss(name)) continue;
    if (name === relative(project.root, shared)) return true;
    const imported = await existing(project, name);
    if (imported && (await includesShared(project, imported, shared, seen)))
      return true;
  }
  return false;
}

async function entryFiles(project) {
  const manifest = JSON.parse(
    await fs.readFile(await safePath(project.root, "package.json"), "utf8"),
  );
  const deps = { ...manifest.dependencies, ...manifest.devDependencies };
  const stems = deps.next
    ? ["app/layout", "src/app/layout", "pages/_app", "src/pages/_app"]
    : deps["@remix-run/react"] || deps["@react-router/dev"]
      ? ["app/root", "src/app/root"]
      : ["src/main", "src/index", "main", "index"];
  const files = new Set();
  for (const stem of stems) {
    for (const ext of extensions) {
      const file = await existing(project, stem + "." + ext);
      if (file) files.add(file);
    }
  }
  const html = await existing(project, "index.html");
  if (html && !deps.next) {
    const htmlEntries = new Set();
    const source = await fs.readFile(html, "utf8");
    for (const match of source.matchAll(/<script\b[^>]*>/gi)) {
      if (!/\btype\s*=\s*["']module["']/i.test(match[0])) continue;
      const src = match[0].match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
      if (!src || /^(?:[a-z]+:|\/\/)/i.test(src)) continue;
      const name = src.replace(/^\/|^\.\//, "");
      if (!extensions.some((ext) => name.endsWith("." + ext))) continue;
      const file = await existing(project, name);
      if (file) htmlEntries.add(file);
    }
    if (htmlEntries.size) return htmlEntries;
  }
  return files;
}

async function detect(project, shared) {
  const candidates = new Set();
  const unresolved = new Set();
  let direct = false;
  for (const entry of await entryFiles(project)) {
    const source = (await fs.readFile(entry, "utf8")).replace(
      /\/\*[\s\S]*?\*\//g,
      "",
    );
    // Only static side-effect imports at an entry point are unambiguous.
    for (const match of source.matchAll(
      /^\s*import\s*["']([^"']+)["']\s*;?/gm,
    )) {
      const specifier = match[1];
      if (!isCss(specifier)) continue;
      const name = resolveLocal(project, entry, specifier);
      if (!name) {
        unresolved.add(specifier);
        continue;
      }
      if (name === relative(project.root, shared)) {
        direct = true;
        continue;
      }
      const file = await existing(project, name);
      if (!file) continue;
      if (!name.startsWith(project.config.directory + "/"))
        candidates.add(file);
    }
  }
  return { candidates: [...candidates], direct, unresolved: [...unresolved] };
}

// Prepare before installation, so invalid explicit paths never cause source writes.
export async function planStylesheet(project, override) {
  const shared = await safePath(
    project.root,
    project.config.directory + "/styles/globals.css",
  );
  const selected = override ?? project.config.globalCss;
  let target;
  if (selected !== undefined) {
    if (
      typeof selected !== "string" ||
      !isCss(selected) ||
      selected.startsWith(project.config.directory + "/")
    ) {
      throw new Error(
        "Select an existing application CSS file outside the installed UI directory.",
      );
    }
    target = await existing(project, selected);
    if (!target) throw new Error("Global stylesheet not found: " + selected);
  }
  if (
    override &&
    project.config.globalCss &&
    override !== project.config.globalCss
  ) {
    const previous = await existing(project, project.config.globalCss);
    if (previous && (await includesShared(project, previous, shared))) {
      throw new Error(
        "Shared stylesheet is already integrated in " +
          project.config.globalCss +
          ". Remove the existing import before selecting a different stylesheet.",
      );
    }
  }
  const { candidates, direct, unresolved } = await detect(project, shared);
  const wired = [];
  for (const candidate of candidates) {
    if (await includesShared(project, candidate, shared)) wired.push(candidate);
  }
  if (direct)
    return {
      message:
        "Shared stylesheet is already imported by an application entry point.",
    };
  if (wired.length) {
    if (wired.length !== 1 || (target && target !== wired[0])) {
      return {
        message:
          "Shared stylesheet is already imported. Review existing imports before selecting another stylesheet.",
      };
    }
    target = wired[0];
  }
  if (!target && unresolved.length) {
    return {
      message:
        "Unresolved global CSS imports: " +
        unresolved.join(", ") +
        ". Review them and run init --css <path> if shared styles are not already loaded.",
    };
  }
  if (!target && candidates.length === 1) target = candidates[0];
  if (!target) {
    const choices = candidates
      .map((file) => relative(project.root, file))
      .join(", ");
    return {
      message: choices
        ? "Multiple global CSS candidates: " +
          choices +
          ". Run init --css <path> to select one."
        : "No global stylesheet detected. Run init --css <path> or import " +
          project.config.directory +
          "/styles/globals.css once from your entry point.",
    };
  }
  const name = relative(project.root, target);
  if (await includesShared(project, target, shared)) {
    return { name, message: "Shared stylesheet already integrated in " + name };
  }
  const source = await fs.readFile(target, "utf8");
  let specifier = relative(path.dirname(target), shared);
  if (!specifier.startsWith(".")) specifier = "./" + specifier;
  if (/[\u0000-\u001f"\\]/.test(specifier))
    throw new Error("Unsupported stylesheet import path.");
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  return { name, target, source, specifier, eol };
}

export async function applyStylesheet(project, plan) {
  if (plan.target) {
    const current = await fs.readFile(plan.target, "utf8");
    if (current !== plan.source)
      throw new Error(
        "Application stylesheet changed during initialization; run init again.",
      );
    // CSS imports must precede ordinary rules, but a charset declaration must remain first.
    const prefix = current.match(
      /^\uFEFF?(?:@charset\s+["'][^"']+["'];[ \t]*(?:\r?\n)?)?/i,
    )[0];
    const separator =
      prefix && !prefix.endsWith("\n") && prefix !== "\uFEFF" ? plan.eol : "";
    const next =
      prefix +
      separator +
      '@import "' +
      plan.specifier +
      '";' +
      plan.eol +
      current.slice(prefix.length);
    await fs.writeFile(plan.target, next);
    console.log("Integrated shared stylesheet in " + plan.name);
  } else {
    console.log(plan.message);
  }
  if (plan.name) {
    project.config.globalCss = plan.name;
    await fs.writeFile(
      project.configPath,
      JSON.stringify(project.config, null, 2) + "\n",
    );
  }
}
