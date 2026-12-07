import assert from "node:assert/strict";
import { withBrowser } from "./browser.mjs";
const url = process.env.DOCS_URL || "http://localhost:3100";
await withBrowser(async ({ send, evaluate, waitFor, click, escape }) => {
  await send("Page.navigate", { url: url + "/#color-picker" });
  await waitFor(
    "!!document.querySelector('button[aria-label^=\"Accent color:\"]')",
  );
  const triggerBounds = () =>
    evaluate(
      `(()=>{const r=document.querySelector('button[aria-label^="Accent color:"]').getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}})()`,
    );
  const initialBounds = await triggerBounds();
  await click('button[aria-label^="Accent color:"]');
  await waitFor(
    "!!document.querySelector('[role=group][aria-label=\"Color controls\"]')",
  );
  const group = '[role=group][aria-label="Color controls"]';
  const panel = group + ":not(.customization-preview *)";
  const before = await evaluate(
    "document.querySelector('button[aria-label^=\"Accent color:\"]').getAttribute('aria-label')",
  );
  const area = await evaluate(
    `(()=>{const r=document.querySelector(${JSON.stringify(panel + " [data-color-area]")}).getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}})()`,
  );
  for (const [type, fx, fy] of [
    ["mousePressed", 0.3, 0.3],
    ["mouseMoved", 0.8, 0.1],
    ["mouseReleased", 0.8, 0.1],
  ])
    await send("Input.dispatchMouseEvent", {
      type,
      x: area.x + area.width * fx,
      y: area.y + area.height * fy,
      button: "left",
      buttons: type === "mouseReleased" ? 0 : 1,
      clickCount: 1,
    });
  const after = await evaluate(
    "document.querySelector('button[aria-label^=\"Accent color:\"]').getAttribute('aria-label')",
  );
  assert.notEqual(before, after);
  assert.deepEqual(
    await triggerBounds(),
    initialBounds,
    "Dragging must not resize or move the color trigger",
  );
  await click(panel + ' button[aria-label="Select #4F947B"]');
  await waitFor(
    "!!document.querySelector('button[aria-label=\"Accent color: #4F947B\"]')",
  );
  assert.deepEqual(
    await triggerBounds(),
    initialBounds,
    "Changing presets must preserve trigger dimensions",
  );
  for (const color of ["#FFFFFF", "#111111", "#AAAAAA"]) {
    await evaluate(
      `(()=>{const input=document.querySelector(${JSON.stringify(panel + ' input[aria-label="HEX color value"]')});Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(input,${JSON.stringify(color)});input.dispatchEvent(new Event("input",{bubbles:true}));input.dispatchEvent(new Event("change",{bubbles:true}));})()`,
    );
    await evaluate(
      `document.querySelector(${JSON.stringify(panel + ' input[aria-label="HEX color value"]')}).dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))`,
    );
    await waitFor(
      "!!document.querySelector(" +
        JSON.stringify('button[aria-label="Accent color: ' + color + '"]') +
        ")",
    );
    assert.deepEqual(
      await triggerBounds(),
      initialBounds,
      color + " must preserve trigger dimensions",
    );
  }
  await click(panel + ' button[aria-label="Select #4F947B"]');
  await evaluate(
    `document.querySelector(${JSON.stringify(panel + " input[type=range]")}).focus()`,
  );
  await escape();
  await waitFor("!document.querySelector(" + JSON.stringify(panel) + ")");
  assert.equal(
    await evaluate("document.activeElement.getAttribute('aria-label')"),
    "Accent color: #4F947B",
  );
  for (const theme of ["light", "dark"]) {
    await evaluate(
      "document.documentElement.dataset.theme=" + JSON.stringify(theme),
    );
    await send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await click('button[aria-label^="Accent color:"]');
    await waitFor("!!document.querySelector(" + JSON.stringify(panel) + ")");
    assert.ok(
      await evaluate(
        `(()=>{const r=document.querySelector(${JSON.stringify(panel)}).getBoundingClientRect();return r.width>0&&r.left>=0&&r.right<=innerWidth+1})()`,
      ),
      theme,
    );
    await escape();
    await waitFor("!document.querySelector(" + JSON.stringify(panel) + ")");
  }
});
console.log(
  "ColorPicker pointer drag, swatches, Escape, focus restoration, light/dark and mobile popup geometry verified.",
);
