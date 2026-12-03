import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";

const configName = "softsurface.json";
const hash = (content) => createHash("sha256").update(content).digest("hex");

async function readOptional(file) {
  try {
    return await fs.readFile(file, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}
export async function safePath(root, relative) {
  if (
    typeof relative !== "string" ||
    !relative ||
    path.isAbsolute(relative) ||
    relative.includes("\\") ||
    relative
      .split("/")
      .some(
        (part) => !part || part === "." || part === ".." || part.includes(":"),
      )
  )
    throw new Error("Unsafe path: " + relative);
  let current = root;
  for (const part of relative.split("/")) {
    current = path.join(current, part);
    try {
      if ((await fs.lstat(current)).isSymbolicLink())
        throw new Error("Refusing symbolic link: " + current);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  return current;
}
export async function openProject(cwd, initialize = false) {
  const root = await fs.realpath(cwd);
  const manifest = await readOptional(await safePath(root, "package.json"));
  if (!manifest)
    throw new Error("Run inside a React project with package.json.");
  const configPath = await safePath(root, configName);
  const raw = await readOptional(configPath);
  if (!raw && !initialize) throw new Error("Run softsurface-ui init first.");
  const config = raw
    ? JSON.parse(raw)
    : { version: 1, directory: "src/components/ui", installed: [], hashes: {} };
  if (
    config.version !== 1 ||
    !Array.isArray(config.installed) ||
    !config.hashes ||
    typeof config.hashes !== "object"
  )
    throw new Error("Invalid softsurface.json");
  await safePath(root, config.directory);
  return { root, configPath, config };
}
export async function inspectFiles(project, registry, files) {
  const result = [];
  for (const file of files) {
    const relative = project.config.directory + "/" + file;
    const target = await safePath(project.root, relative);
    const previous = await readOptional(target);
    const next = registry.files[file];
    const previousHash = previous === null ? null : hash(previous);
    const unchanged = previous === next;
    const customized =
      previous !== null &&
      !unchanged &&
      previousHash !== project.config.hashes[file];
    result.push({ file, target, previous, next, unchanged, customized });
  }
  return result;
}
export async function installFiles(
  project,
  registry,
  files,
  names,
  { update = false, overwrite = false } = {},
) {
  const inspected = await inspectFiles(project, registry, files);
  // The global stylesheet belongs to the consumer once initialized.
  const plan = inspected.filter(
    (item) =>
      item.file !== "styles/globals.css" ||
      item.previous === null ||
      item.unchanged ||
      overwrite,
  );
  const conflicts = plan.filter(
    (item) =>
      !item.unchanged &&
      item.previous !== null &&
      (!update || item.customized) &&
      !overwrite,
  );
  if (conflicts.length)
    throw new Error(
      "Existing files would be overwritten: " +
        conflicts.map((item) => item.file).join(", ") +
        ". Review with diff; use update or explicit --overwrite.",
    );
  for (const item of plan) {
    if (!item.unchanged) {
      await fs.mkdir(path.dirname(item.target), { recursive: true });
      await fs.writeFile(item.target, item.next, {
        flag: item.previous === null ? "wx" : "w",
      });
      console.log("Copied " + item.file);
    }
    project.config.hashes[item.file] = hash(item.next);
  }
  project.config.installed = [
    ...new Set([...project.config.installed, ...names]),
  ].sort();
  await fs.writeFile(
    project.configPath,
    JSON.stringify(project.config, null, 2) + "\n",
  );
}
