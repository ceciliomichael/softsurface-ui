#!/usr/bin/env node
import { loadRegistry, resolveFiles, resolveDependencies } from "../lib/registry.mjs";
import { openProject, inspectFiles, installFiles } from "../lib/project.mjs";
import { planStylesheet, applyStylesheet } from "../lib/stylesheet.mjs";

const help =
  "Usage: softsurface-ui init [--css <path>] | list | add <names...> [--all] [--overwrite] | diff [names...] | update [names...] [--overwrite]";
async function main() {
  const [command, ...args] = process.argv.slice(2);
  if (!command || command === "--help" || command === "help") {
    console.log(help);
    return;
  }
  const registry = await loadRegistry();
  if (command === "list") {
    console.log(Object.keys(registry.components).sort().join("\n"));
    return;
  }
  if (!["init", "add", "diff", "update"].includes(command))
    throw new Error(help);
  let stylesheet;
  if (command === "init" && args.includes("--css")) {
    const index = args.indexOf("--css");
    stylesheet = args[index + 1];
    if (!stylesheet || stylesheet.startsWith("-"))
      throw new Error("--css requires a project-relative stylesheet path.");
    args.splice(index, 2);
  }
  const allowed =
    command === "add"
      ? ["--all", "--overwrite"]
      : command === "update"
        ? ["--overwrite"]
        : [];
  for (const arg of args)
    if (arg.startsWith("-") && !allowed.includes(arg))
      throw new Error("Unknown option: " + arg);
  const project = await openProject(process.cwd(), command === "init");
  const explicit = args.filter((arg) => !arg.startsWith("-"));
  if (command === "init" && explicit.length) throw new Error(help);
  let names = args.includes("--all")
    ? Object.keys(registry.components)
    : explicit;
  if (!names.length && ["diff", "update"].includes(command))
    names = project.config.installed;
  if (command === "add" && !names.length)
    throw new Error("Specify component names or --all.");
  const files = resolveFiles(registry, names);
  const stylesheetPlan =
    command === "init" ? await planStylesheet(project, stylesheet) : null;
  if (command === "diff") {
    for (const item of await inspectFiles(project, registry, files)) {
      if (item.unchanged) continue;
      console.log("--- local/" + item.file + "\n+++ registry/" + item.file);
      if (item.previous !== null)
        console.log(
          item.previous
            .split("\n")
            .map((line) => "-" + line)
            .join("\n"),
        );
      console.log(
        item.next
          .split("\n")
          .map((line) => "+" + line)
          .join("\n"),
      );
    }
    return;
  }
  await installFiles(project, registry, files, names, {
    update: command === "update",
    overwrite: args.includes("--overwrite"),
  });
  if (stylesheetPlan) await applyStylesheet(project, stylesheetPlan);
  const dependencies = Object.entries(resolveDependencies(registry, files));
  if (dependencies.length) {
    console.log("Install these rendering dependencies in your project (your package.json was not modified):");
    for (const dev of [false, true]) {
      const packages = dependencies.filter(([, item]) => Boolean(item.dev) === dev).map(([name, item]) => name + "@" + item.version);
      if (packages.length) console.log("npm install " + (dev ? "-D " : "") + packages.join(" "));
    }
  }
}
main().catch((error) => {
  console.error("SoftSurfaceUI: " + error.message);
  process.exitCode = 1;
});
