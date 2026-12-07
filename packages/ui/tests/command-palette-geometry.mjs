import assert from "node:assert/strict";
import { withBrowser, pause } from "./browser.mjs";
const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
  await send("Page.navigate", { url: url + "/#command-palette" });
  const openButton = ".preview button";
  const selector = "dialog[open] [data-command-palette]";
  const input = selector + ' input[role="combobox"]';
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Command Palette'",
  );
  await click(openButton);
  await waitFor("!!document.querySelector(" + JSON.stringify(input) + ")");
  await pause(200);
  assert.ok(
    await evaluate(
      "document.activeElement===document.querySelector(" +
        JSON.stringify(input) +
        ")",
    ),
  );
  const bounds = () =>
    evaluate(
      `(()=>{const dialog=document.querySelector(${JSON.stringify(selector)}).closest("dialog"),result=dialog.querySelector("[data-command-results]"),r=dialog.getBoundingClientRect();return {width:r.width,height:r.height,results:result.clientHeight};})()`,
    );
  const initial = await bounds();
  assert.ok(
    await evaluate("!document.querySelector('dialog[open] button')"),
    "No redundant close button",
  );
  assert.ok(
    await evaluate(
      `(()=>{const input=document.querySelector(${JSON.stringify(input)});const a=input.getBoundingClientRect(),b=input.closest("dialog").getBoundingClientRect();return Math.abs(a.left-b.left-(b.right-a.right))<1;})()`,
    ),
    "Search spans the header with equal side insets",
  );
  assert.ok(
    await evaluate(
      `(()=>{const input=document.querySelector(${JSON.stringify(input)});const css=getComputedStyle(input);const icon=input.parentElement.querySelector("svg");return css.outlineStyle==="none"&&css.boxShadow!=="none"&&parseFloat(css.borderRadius)>0&&!!icon&&input.getBoundingClientRect().left<icon.getBoundingClientRect().left;})()`,
    ),
    "Shared recessed Input with leading icon and no ordinary focus outline",
  );
  const query = async (value) => {
    await evaluate(
      `(()=>{const el=document.querySelector(${JSON.stringify(input)});Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event("input",{bubbles:true}));})()`,
    );
    await pause(80);
  };
  await query("zzzz");
  await waitFor("!!document.querySelector('dialog[open] [role=status]')");
  assert.deepEqual(
    await bounds(),
    initial,
    "Empty search must not resize the palette",
  );
  await query("stngs");
  assert.ok(
    await evaluate(
      "!!document.querySelector('dialog[open] [data-command-id=settings][aria-selected=true] mark')",
    ),
  );
  assert.deepEqual(
    await bounds(),
    initial,
    "Filtered search must not resize the palette",
  );
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
  });
  await waitFor(
    "!document.querySelector('dialog[open]')&&document.querySelector('.preview [role=status]')?.textContent==='Settings selected'",
  );
  assert.ok(
    await evaluate(
      "document.activeElement===document.querySelector('.preview button')",
    ),
    "Selection restores trigger focus",
  );
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    await send("Emulation.setDeviceMetricsOverride", {
      width: 360,
      height: 640,
      deviceScaleFactor: 1,
      mobile: false,
    });
    const surface = () =>
      evaluate(
        `(()=>{const s=getComputedStyle(document.querySelector(".preview button"));return {shadow:s.boxShadow,border:s.border};})()`,
      );
    await evaluate("document.activeElement?.blur()");
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
    await pause(200);
    const original = await surface();
    await click(openButton);
    await waitFor("!!document.querySelector(" + JSON.stringify(selector) + ")");
    await pause(200);
    assert.ok(
      await evaluate(
        `getComputedStyle(document.querySelector(${JSON.stringify(input)})).outlineStyle==="none"`,
      ),
      theme + " input focus treatment",
    );
    assert.ok(
      await evaluate(
        `(()=>{const d=document.querySelector(${JSON.stringify(selector)}).closest("dialog"),r=d.getBoundingClientRect(),results=d.querySelector("[data-command-results]");return r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1&&results.clientHeight>0&&results.scrollWidth<=results.clientWidth+1;})()`,
      ),
      theme + " mobile geometry",
    );
    await escape();
    await waitFor("!document.querySelector('dialog[open]')");
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
    await pause(200);
    assert.deepEqual(
      await surface(),
      original,
      theme + " Escape must preserve the original border and shadow",
    );
    assert.ok(
      await evaluate(
        "document.activeElement===document.querySelector('.preview button')",
      ),
      "Escape restores trigger focus",
    );
    assert.equal(
      await evaluate("getComputedStyle(document.activeElement).outlineStyle"),
      "none",
      theme + " Escape must not restore a dark ring",
    );
  }
  await send("Emulation.clearDeviceMetricsOverride");
  await click(openButton);
  await waitFor("!!document.querySelector(" + JSON.stringify(selector) + ")");
  await pause(200);
  for (const type of ["mousePressed", "mouseReleased"]) {
    await send("Input.dispatchMouseEvent", {
      type,
      x: 4,
      y: 4,
      button: "left",
      clickCount: 1,
    });
  }
  await waitFor("!document.querySelector('dialog[open]')");
  assert.ok(
    await evaluate(
      "document.activeElement===document.querySelector('.preview button')",
    ),
    "Outside click restores trigger focus",
  );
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
    `(()=>{const el=document.querySelector('dialog[open] input');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'button');el.dispatchEvent(new Event('input',{bubbles:true}));})()`,
  );
  await waitFor(
    "!!document.querySelector('dialog[open] [data-command-id=button][aria-selected=true]')",
  );
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
  });
  await waitFor(
    "document.querySelector('main h1')?.textContent==='Button'&&!document.querySelector('dialog[open]')",
  );
});
console.log(
  "CommandPalette stable size, fuzzy highlights, keyboard selection, focus restoration, mobile themes and documentation shortcut verified.",
);
