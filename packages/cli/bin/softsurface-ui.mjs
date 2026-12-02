#!/usr/bin/env node
import { loadRegistry, resolveFiles } from "../lib/registry.mjs";
import { openProject, inspectFiles, installFiles } from "../lib/project.mjs";

const help =
  "Usage: softsurface-ui init | list | add <names...> [--all] [--overwrite] | diff [names...] | update [names...] [--overwrite]";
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
  if (command === "init")
    console.log(
      "Import " +
        project.config.directory +
        "/styles/tokens.css once from your application entry point.",
    );
}
main().catch((error) => {
  console.error("SoftSurfaceUI: " + error.message);
  process.exitCode = 1;
});
