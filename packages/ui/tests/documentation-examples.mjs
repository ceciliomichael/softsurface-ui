// Check rendered docs examples against a fresh CLI installation.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { withBrowser } from "./browser.mjs";

const docs = fileURLToPath(new URL("../../../apps/docs/", import.meta.url));
const cli = fileURLToPath(
  new URL("../../cli/bin/softsurface-ui.mjs", import.meta.url),
);
const tsc = fileURLToPath(
  new URL("../../../node_modules/typescript/bin/tsc", import.meta.url),
);
const root = await mkdtemp(path.join(docs, ".ss-doc-consumer-"));
const url = process.env.DOCS_URL || "http://localhost:3100";
try {
  await mkdir(path.join(root, "src"));
  await writeFile(
    path.join(root, "package.json"),
    JSON.stringify({ name: "docs-examples", private: true, type: "module" }),
  );
  await writeFile(
    path.join(root, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "ES2022",
        module: "ESNext",
        moduleResolution: "Bundler",
        jsx: "react-jsx",
        strict: true,
        skipLibCheck: true,
        noEmit: true,
        lib: ["DOM", "DOM.Iterable", "ES2022"],
        types: ["react", "react-dom"],
      },
      include: ["src"],
    }),
  );
  for (const args of [["init"], ["add", "--all"]])
    execFileSync(process.execPath, [cli, ...args], {
      cwd: root,
      stdio: "pipe",
    });
  const examples = [];
  await withBrowser(async ({ send, evaluate, waitFor }) => {
    await send("Page.navigate", { url });
    await waitFor("!!document.querySelector('.sidebar nav a')");
    const ids = await evaluate(
      "[...document.querySelectorAll('.sidebar nav h3')].filter(h=>h.textContent!=='Getting started').flatMap(h=>[...h.parentElement.querySelectorAll('a')].map(a=>a.hash.slice(1)))",
    );
    const pages = [...new Set(ids)];
    assert.equal(pages.length, 43);
    let variants = 0;
    for (const page of pages) {
      await evaluate("location.hash=" + JSON.stringify(page));
      await waitFor(
        "document.querySelector('.content h1')?.textContent.toLowerCase().replaceAll(' ','-')===" +
          JSON.stringify(page) +
          " && !!document.querySelector('.preview')",
        page,
      );
      const codes = await evaluate(
        "[...new Set([...document.querySelectorAll('.content pre')].map(p=>p.textContent).filter(code=>code.startsWith('\"use client\";')))]",
      );
      assert.ok(codes.length >= 1, page);
      codes.forEach((code, index) =>
        examples.push({ name: page + "-" + index, code }),
      );
      const customized = await evaluate(
        "!!document.querySelector('.customization-preview')",
      );
      if (customized) {
        variants++;
        assert.equal(codes.length, 2, page);
        for (const theme of ["light", "dark"]) {
          await evaluate(
            "document.documentElement.dataset.theme=" + JSON.stringify(theme),
          );
          const visible = await evaluate(
            "(()=>{const preview=document.querySelector('.customization-preview');return preview.childElementCount>0 && preview.getBoundingClientRect().height>0})()",
          );
          assert.ok(visible, page + " " + theme);
        }
      }
    }
    assert.equal(variants, 40);
    await evaluate("location.hash='#tabs'");
    await waitFor(
      "!!document.querySelector('.customization-preview [aria-label=Workspace]')",
    );
    await send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: false,
    });
    const layout = await evaluate(
      "(()=>{const p=document.querySelector('.customization-preview');const tabs=p.querySelector('[role=tablist]');return {width:p.clientWidth,scroll:p.scrollWidth,tabs:tabs.getBoundingClientRect().width,viewport:document.documentElement.clientWidth}})()",
    );
    assert.ok(
      layout.scroll <= layout.width + 1 && layout.tabs <= layout.viewport,
      JSON.stringify(layout),
    );
    await send("Emulation.clearDeviceMetricsOverride");
    console.log(
      "Visited " +
        pages.length +
        " component pages and " +
        variants +
        " customization sections in both themes.",
    );
  });
  for (const { name, code } of examples)
    await writeFile(path.join(root, "src", name + ".tsx"), code);
  execFileSync(
    process.execPath,
    [tsc, "--noEmit", "-p", path.join(root, "tsconfig.json")],
    { cwd: root, stdio: "inherit" },
  );
  console.log(
    "Typechecked " +
      examples.length +
      " copyable examples against a fresh CLI consumer.",
  );
} finally {
  await rm(root, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 300,
  });
}
