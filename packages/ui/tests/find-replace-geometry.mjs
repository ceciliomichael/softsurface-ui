import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";

const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
  const resize = (width) =>
    send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
  await resize(1440);
  await send("Page.navigate", { url: url + "/#find-replace" });
  await waitFor("!!document.querySelector('.preview textarea')");
  const editorBox = (scope) =>
    evaluate(
      `(()=>{const r=document.querySelector(${JSON.stringify(scope + " textarea")}).getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()`,
    );
  const shortcut = async (key) => {
    for (const type of ["keyDown", "keyUp"]) {
      await send("Input.dispatchKeyEvent", {
        type,
        key,
        code: "Key" + key.toUpperCase(),
        modifiers: 2,
        windowsVirtualKeyCode: key.toUpperCase().charCodeAt(0),
      });
    }
  };
  assert.equal(
    await evaluate("!!document.querySelector('.preview [data-find-replace]')"),
    false,
  );
  const initialBox = await editorBox(".preview");
  await evaluate("document.querySelector('.preview textarea').focus()");
  await shortcut("f");
  await waitFor("!!document.querySelector('.preview [data-find-replace]')");
  await waitFor("document.activeElement.getAttribute('aria-label')==='Find'");
  assert.deepEqual(await editorBox(".preview"), initialBox);
  assert.equal(
    await evaluate(
      "document.querySelector('.preview [role=dialog]').getAttribute('aria-modal')",
    ),
    "false",
  );
  assert.equal(
    await evaluate(
      "!!document.querySelector('.preview [data-find-replace] input[aria-label=Replace]').closest('[hidden]')",
    ),
    true,
  );
  await shortcut("h");
  await waitFor(
    "!document.querySelector('.preview [data-find-replace] input[aria-label=Replace]').closest('[hidden]')",
  );
  assert.deepEqual(await editorBox(".preview"), initialBox);
  const base = ".preview [data-find-replace]";
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    const surface = await evaluate(
      `(()=>{const p=document.querySelector('.preview [data-find-replace]'),s=getComputedStyle(p);return {border:s.borderTopWidth,shadow:s.boxShadow}})()`,
    );
    assert.equal(surface.border, "1px");
    assert.notEqual(surface.shadow, "none");
    assert.ok(
      !surface.shadow.includes("0px 0px 0px 1px"),
      JSON.stringify({ theme, surface }),
    );
  }
  await evaluate("document.documentElement.dataset.theme='light'");
  const edges = await evaluate(
    `(()=>{const p=document.querySelector('.preview [data-find-replace]'),d=p.querySelector('[data-orientation=vertical]'),a=p.getBoundingClientRect(),b=d.getBoundingClientRect();return [b.top-a.top,a.bottom-b.bottom]})()`,
  );
  assert.ok(
    edges.every((gap) => Math.abs(gap - 1) <= 1),
    JSON.stringify(edges),
  );
  const disclosure = await evaluate(
    `(()=>{const p=document.querySelector('.preview [data-find-replace]'),b=p.querySelector('button[aria-label="Hide replace"]'),d=p.querySelector('[data-orientation=vertical]'),a=p.getBoundingClientRect(),r=b.getBoundingClientRect(),line=d.getBoundingClientRect();return {edges:[r.top-a.top,a.bottom-r.bottom,r.left-a.left,line.left-r.right],describedBy:b.getAttribute('aria-describedby'),x:r.left+r.width/2,y:r.top+3}})()`,
  );
  assert.ok(
    disclosure.edges.slice(0, 3).every((gap) => Math.abs(gap - 1) <= 1) &&
      Math.abs(disclosure.edges[3]) <= 1,
    JSON.stringify(disclosure),
  );
  assert.equal(disclosure.describedBy, null);
  const background = await evaluate(
    "getComputedStyle(document.querySelector('.preview button[aria-label=\"Hide replace\"]')).backgroundColor",
  );
  await send("Input.dispatchMouseEvent", {
    type: "mouseMoved",
    x: disclosure.x,
    y: disclosure.y,
  });
  await pause(200);
  assert.notEqual(
    await evaluate(
      "getComputedStyle(document.querySelector('.preview button[aria-label=\"Hide replace\"]')).backgroundColor",
    ),
    background,
  );
  for (const type of ["mousePressed", "mouseReleased"]) {
    await send("Input.dispatchMouseEvent", {
      type,
      x: disclosure.x,
      y: disclosure.y,
      button: "left",
      clickCount: 1,
    });
  }
  await waitFor(
    "!!document.querySelector('.preview [data-find-replace] input[aria-label=Replace]').closest('[hidden]')",
  );
  await click(base + ' button[aria-label="Show replace"]');
  await waitFor(
    "!document.querySelector('.preview [data-find-replace] input[aria-label=Replace]').closest('[hidden]')",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('.preview [data-find-replace]').getBoundingClientRect().width <= 520",
    ),
    "The documentation example should remain compact on desktop",
  );
  const density = await evaluate(
    `(()=>{const p=document.querySelector('.preview [data-find-replace]');return {width:p.getBoundingClientRect().width,height:p.getBoundingClientRect().height,disclosure:p.querySelector('button[aria-label="Hide replace"]').getBoundingClientRect().width,background:p.dataset.background,field:p.querySelector('input[aria-label=Find]').getBoundingClientRect().height}})()`,
  );
  assert.ok(
    density.height <= 73 &&
      density.disclosure === 28 &&
      density.field <= 30 &&
      density.field >= 26 &&
      density.background === "secondary",
    JSON.stringify(density),
  );
  const rowGap = await evaluate(
    `(()=>{const p=document.querySelector('.preview [data-find-replace]'),find=p.querySelector('input[aria-label=Find]').parentElement,replace=p.querySelector('input[aria-label=Replace]').parentElement;return replace.getBoundingClientRect().top-find.getBoundingClientRect().bottom})()`,
  );
  assert.ok(
    Math.abs(rowGap - 4) < 1,
    "Find and Replace rows must match the 4px panel padding",
  );
  await waitFor(
    "document.querySelector('.preview [data-find-replace] [role=status]').textContent==='1 of 5'",
  );
  await click(base + ' button[aria-label="Next match"]');
  await waitFor(
    "document.querySelector('.preview [data-find-replace] [role=status]').textContent==='2 of 5'",
  );
  assert.equal(
    await evaluate(
      "(()=>{const e=document.querySelector('.preview textarea');return e.value.slice(e.selectionStart,e.selectionEnd)})()",
    ),
    "project",
  );
  await click(base + ' button[aria-label="Preserve case"]');
  await click(base + ' button[aria-label="Replace all matches"]');
  await waitFor(
    "document.querySelector('.preview [data-find-replace] [role=status]').textContent==='No results'",
  );
  assert.match(
    await evaluate("document.querySelector('.preview textarea').value"),
    /Workspace notes and WORKSPACE status/,
  );
  for (const width of [1440, 390, 320]) {
    await resize(width);
    await pause(120);
    const layout = await evaluate(
      `[...document.querySelectorAll('[data-find-replace]')].map(e=>({width:e.clientWidth,scroll:e.scrollWidth,controls:[...e.querySelectorAll('input,button')].filter(c=>c.getBoundingClientRect().width>0).every(c=>{const a=e.getBoundingClientRect(),b=c.getBoundingClientRect();return b.left>=a.left-1&&b.right<=a.right+1})}))`,
    );
    for (const panel of layout)
      assert.ok(
        panel.scroll <= panel.width + 1 && panel.controls,
        JSON.stringify({ width, panel }),
      );
  }
  await resize(1440);
  await evaluate("location.hash='markdown-playground'");
  await waitFor(
    "!!document.querySelector('[data-workspace=markdown] [data-code-editor][data-ready=true]')",
  );
  const workspaceEditorBox = () =>
    evaluate(
      "(()=>{const r=document.querySelector('[data-workspace=markdown] [data-code-editor]').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()",
    );
  const workspaceBox = await workspaceEditorBox();
  await click(
    '[data-workspace=markdown] button[aria-label="Find and replace"]',
  );
  await waitFor(
    "!!document.querySelector('[data-workspace=markdown] [data-find-replace]')",
  );
  await waitFor("document.activeElement.getAttribute('aria-label')==='Find'");
  assert.deepEqual(await workspaceEditorBox(), workspaceBox);
  await shortcut("h");
  await waitFor(
    "!document.querySelector('[data-workspace=markdown] [data-find-replace] input[aria-label=Replace]').closest('[hidden]')",
  );
  assert.deepEqual(await workspaceEditorBox(), workspaceBox);
  await escape();
  await waitFor(
    "!document.querySelector('[data-workspace=markdown] [data-find-replace]')",
  );
  assert.equal(
    await evaluate("document.activeElement.getAttribute('role')"),
    "textbox",
  );
  console.log(
    "FindReplace: match navigation, editor selection, case-preserving replacements, 320–1440px layout, and playground focus verified.",
  );
});
