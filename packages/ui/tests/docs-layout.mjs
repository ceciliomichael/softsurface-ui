// Run with the docs server available at DOCS_URL.
import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
  const resize = async (width) => {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await pause(100);
  };
  const navigate = async (id, condition) => {
    await evaluate("location.hash=" + JSON.stringify(id));
    await waitFor(condition, id);
  };
  await resize(1440);
  await send("Page.navigate", { url: url + "/#components" });
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Components'",
  );
  const ids = await evaluate(
    "[...document.querySelectorAll('.sidebar nav a[href^=\"#\"]')].map(a=>a.hash.slice(1)).filter(id=>id!=='components')",
  );
  assert.equal(new Set(ids).size, 75);
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await resize(width);
    for (const [id, title] of [
      ["introduction", "Build with"],
      ["components", "Components"],
      ["button", "Button"],
      ["installation", "Installation"],
      ["markdown-guide", "Markdown syntax"],
      ["diagram-guide", "Diagram syntax"],
      ["playground", "Playground"],
      ["diagram-playground", "Playground"],
    ]) {
      await navigate(
        id,
        "document.querySelector('main h1')?.textContent.startsWith(" +
          JSON.stringify(title) +
          ")" +
          (id === "playground" || id === "diagram-playground"
            ? "&&document.querySelector('[data-workspace]')?.dataset.workspace===" +
              JSON.stringify(id === "playground" ? "markdown" : "diagram")
            : ""),
      );
      await pause(30);
      assert.ok(
        await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
        id + " at " + width,
      );
    }
  }
  await resize(1440);
  await navigate(
    "playground",
    "document.querySelector('[data-workspace]')?.dataset.workspace==='markdown'",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('[aria-label=\"Live preview\"]').clientWidth>=800",
    ),
  );
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('nav[aria-label=\"Primary navigation\"] a[aria-current]'),'::after').content",
    ),
    "none",
  );
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('nav[aria-label=\"Primary navigation\"] a[aria-current]')).textDecorationLine",
    ),
    "none",
  );
  const setSource = async (label, value) => {
    await evaluate(
      `(()=>{const el=document.querySelector('textarea[aria-label="'+${JSON.stringify(label)}+'"]');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event('input',{bubbles:true}));})()`,
    );
  };
  await setSource("Markdown source", "# Workspace draft");
  await waitFor(
    "document.querySelector('[aria-label=\"Live preview\"]').textContent.includes('Workspace draft')",
  );
  await evaluate(
    "document.querySelector('[role=separator][aria-label=\"Resize editor and preview\"]').focus()",
  );
  const prior = await evaluate(
    "Number(document.activeElement.getAttribute('aria-valuenow'))",
  );
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "ArrowRight",
    code: "ArrowRight",
    windowsVirtualKeyCode: 39,
  });
  await waitFor(
    "Number(document.querySelector('[role=separator][aria-label=\"Resize editor and preview\"]').getAttribute('aria-valuenow'))>" +
      prior,
  );
  const ratio = await evaluate(
    "document.querySelector('[role=separator][aria-label=\"Resize editor and preview\"]').getAttribute('aria-valuenow')",
  );
  await click(
    'nav[aria-label="Playground mode"] a[href="#diagram-playground"]',
  );
  await waitFor(
    "document.querySelector('[data-workspace]')?.dataset.workspace==='diagram'",
  );
  assert.equal(
    await evaluate(
      "document.querySelector('[role=separator][aria-label=\"Resize editor and preview\"]').getAttribute('aria-valuenow')",
    ),
    ratio,
  );
  await setSource(
    "Diagram source",
    "flowchart TD\nA[Draft start] --> B[Draft end]",
  );
  await waitFor(
    "document.querySelector('svg[data-diagram-kind]')?.textContent.includes('Draft end')",
  );
  await click(
    'nav[aria-label="Playground mode"] a[href="#markdown-playground"]',
  );
  await waitFor(
    "document.querySelector('textarea[aria-label=\"Markdown source\"]')?.value==='# Workspace draft'",
  );
  await send("Page.reload");
  await waitFor(
    "document.querySelector('textarea[aria-label=\"Markdown source\"]')?.value==='# Workspace draft'",
  );
  await navigate(
    "diagram-playground",
    "document.querySelector('textarea[aria-label=\"Diagram source\"]')?.value.includes('Draft end')",
  );
  await click('button[aria-label="Reset source"]');
  await waitFor(
    "!document.querySelector('textarea[aria-label=\"Diagram source\"]').value.includes('Draft end')",
  );
  await resize(390);
  await click('button[aria-label="Preview only"]');
  await waitFor(
    "document.querySelector('[data-workspace]').dataset.mode==='preview'",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('[aria-label=\"Live preview\"]').clientWidth>=340",
    ),
  );
  await click('button[aria-label="Editor only"]');
  await waitFor(
    "document.querySelector('[data-workspace]').dataset.mode==='source'",
  );
  await click('button[aria-label="Toggle navigation"]');
  await waitFor("!!document.querySelector('dialog[open] nav')");
  await escape();
  await waitFor("!document.querySelector('dialog[open]')");
  await resize(1440);
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "k",
    code: "KeyK",
    modifiers: 2,
    windowsVirtualKeyCode: 75,
  });
  await waitFor(
    "!!document.querySelector('dialog[open] input[aria-label=\"Search all documentation\"]')",
  );
  await evaluate(
    "(()=>{const el=document.querySelector('dialog[open] input');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'button');el.dispatchEvent(new Event('input',{bubbles:true}));})()",
  );
  await waitFor("!!document.querySelector('dialog[open] a[href=\"#button\"]')");
  await click('dialog[open] a[href="#button"]');
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Button'&&!document.querySelector('dialog[open]')",
  );
  await navigate(
    "button/api-reference",
    "document.querySelector('input[aria-label=\"Filter API properties\"]')!==null",
  );
  await pause(150);
  await evaluate(
    "(()=>{const el=document.querySelector('input[aria-label=\"Filter API properties\"]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'variant');el.dispatchEvent(new Event('input',{bubbles:true}));})()",
  );
  await waitFor("document.querySelectorAll('.api-table tbody tr').length===1");
  assert.ok(
    await evaluate(
      "document.querySelector('.api-table tbody').textContent.includes('variant')",
    ),
  );
  await click('button[aria-label="Toggle color theme"]');
  await waitFor("document.documentElement.dataset.theme==='dark'");
  assert.ok(
    await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
  );
  console.log(
    "Documentation shell, 48 responsive page checks, combined workspace, keyboard resize, persisted drafts, mobile navigation, search, API filtering and theme verified.",
  );
});
